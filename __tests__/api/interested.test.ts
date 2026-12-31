import { NextRequest } from "next/server";
import { POST } from "@/app/api/interested/route";
import { prisma } from "@/lib/prisma";

jest.mock("@/lib/prisma", () => ({
  prisma: {
    interestLead: {
      create: jest.fn().mockResolvedValue({ id: "lead_1" }),
      update: jest.fn().mockResolvedValue({}),
    },
    sentEmailLog: {
      count: jest.fn().mockResolvedValue(0),
      create: jest.fn().mockResolvedValue({}),
    },
    $executeRawUnsafe: jest.fn().mockResolvedValue(0),
  },
}));

const mockSendMail = jest.fn().mockResolvedValue({});
jest.mock("nodemailer", () => ({
  createTransport: jest.fn(() => ({ sendMail: mockSendMail })),
}));

const lead = prisma.interestLead as unknown as { create: jest.Mock; update: jest.Mock };

let n = 0;
function post(body: Record<string, unknown>) {
  n += 1;
  return POST(
    new NextRequest("http://localhost/api/interested", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "x-forwarded-for": `10.1.0.${n}`, origin: "http://localhost" },
    })
  );
}

const base = {
  name: "Test User",
  company: "Test Co",
  email: "test@example.com",
  phone: "+91 98765 43210",
};

describe("Interested API", () => {
  const env = { ...process.env };
  beforeEach(() => {
    jest.clearAllMocks();
    lead.create.mockResolvedValue({ id: "lead_1" });
    process.env.SMTP_HOST = "smtp.example.com";
    process.env.SMTP_USER = "user";
    process.env.SMTP_PASS = "pass";
  });
  afterEach(() => {
    delete process.env.NOTION_TOKEN;
    delete process.env.NOTION_CRM_DATABASE_ID;
    jest.restoreAllMocks();
  });
  afterAll(() => {
    process.env = env;
  });

  it("saves the lead, sends the email and records it as sent", async () => {
    const res = await post({ ...base, message: "Hello" });
    expect(res.status).toBe(200);
    expect(lead.create).toHaveBeenCalledTimes(1);
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    expect(mockSendMail.mock.calls[0][0].to).toBe("harshvardhan@turbobytesconsulting.com");
    expect(lead.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ mailStatus: "sent" }) })
    );
  });

  it("accepts a submission without a message", async () => {
    const res = await post(base);
    expect(res.status).toBe(200);
  });

  it("rejects a missing phone or company and a bad email", async () => {
    expect((await post({ ...base, phone: "" })).status).toBe(400);
    expect((await post({ ...base, company: "" })).status).toBe(400);
    expect((await post({ ...base, email: "nope" })).status).toBe(400);
    expect(lead.create).not.toHaveBeenCalled();
  });

  it("drops honeypot submissions without saving or sending", async () => {
    const res = await post({ ...base, website: "spam.example" });
    expect(res.status).toBe(200);
    expect(lead.create).not.toHaveBeenCalled();
    expect(mockSendMail).not.toHaveBeenCalled();
  });

  it("blocks posts from other sites", async () => {
    const res = await POST(
      new NextRequest("http://localhost/api/interested", {
        method: "POST",
        body: JSON.stringify(base),
        headers: { origin: "https://evil.example" },
      })
    );
    expect(res.status).toBe(403);
  });

  it("keeps the lead and logs an ALERT when mail settings are missing", async () => {
    delete process.env.SMTP_PASS;
    const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    const res = await post(base);
    expect(res.status).toBe(200);
    expect(lead.create).toHaveBeenCalledTimes(1);
    expect(mockSendMail).not.toHaveBeenCalled();
    expect(lead.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ mailStatus: "skipped:smtp_not_configured" }) })
    );
    expect(errSpy.mock.calls.some((c) => String(c[0]).includes("ALERT"))).toBe(true);
    errSpy.mockRestore();
  });

  it("records a failed send when Gmail refuses", async () => {
    mockSendMail.mockRejectedValueOnce(new Error("535 auth failed"));
    const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    const res = await post(base);
    expect(res.status).toBe(200);
    expect(lead.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ mailStatus: "failed", mailError: "535 auth failed" }) })
    );
    errSpy.mockRestore();
  });

  it("tells the visitor when the lead could be neither saved nor emailed", async () => {
    lead.create.mockRejectedValueOnce(new Error("db down"));
    delete process.env.SMTP_HOST;
    const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    const res = await post(base);
    expect(res.status).toBe(500);
    errSpy.mockRestore();
  });

  describe("Notion CRM", () => {
    function notionMock(existingUrl: string | null, createStatus = 200) {
      return jest.spyOn(global, "fetch").mockImplementation(async (input) => {
        const url = String(input);
        if (url.endsWith("/query")) {
          return new Response(JSON.stringify({ results: existingUrl ? [{ url: existingUrl }] : [] }), { status: 200 });
        }
        return new Response(JSON.stringify(createStatus === 200 ? { url: "https://notion.so/new" } : { message: "bad" }), {
          status: createStatus,
        });
      });
    }

    beforeEach(() => {
      process.env.NOTION_TOKEN = "secret_test";
      process.env.NOTION_CRM_DATABASE_ID = "db123";
    });

    it("adds a labelled Warm row and records it as added", async () => {
      const fetchSpy = notionMock(null);
      const res = await post({ ...base, message: "Hi", source: "year-end-2026" });
      expect(res.status).toBe(200);
      const create = fetchSpy.mock.calls.find((c) => String(c[0]).endsWith("/pages"));
      expect(create).toBeTruthy();
      const body = JSON.parse(String((create![1] as RequestInit).body));
      expect(body.parent).toEqual({ database_id: "db123" });
      expect(body.properties.Company.title[0].text.content).toBe("Test Co");
      expect(body.properties.Contact.rich_text[0].text.content).toBe("Test User");
      expect(body.properties.Email.email).toBe("test@example.com");
      expect(body.properties.Stage.select.name).toBe("Warm");
      expect(body.properties["Last touch"].rich_text[0].text.content).toContain("Website: I'm interested form (year-end-2026)");
      expect(body.properties.Notes.rich_text[0].text.content).toContain("Phone: +91 98765 43210");
      expect(lead.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ crmStatus: "added", crmError: null }) })
      );
    });

    it("links to an existing CRM row instead of changing it", async () => {
      const fetchSpy = notionMock("https://notion.so/existing");
      await post(base);
      const methods = fetchSpy.mock.calls.map((c) => String(c[0]));
      expect(methods.filter((u) => u.includes("/pages/"))).toHaveLength(0); // no update of an existing page
      const create = fetchSpy.mock.calls.find((c) => String(c[0]).endsWith("/pages"));
      const body = JSON.parse(String((create![1] as RequestInit).body));
      expect(body.properties.Notes.rich_text[0].text.content).toContain("Already in the CRM: https://notion.so/existing");
    });

    it("records a failed CRM write and logs an ALERT", async () => {
      notionMock(null, 400);
      const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});
      const res = await post(base);
      expect(res.status).toBe(200);
      expect(lead.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ crmStatus: "failed" }) })
      );
      expect(errSpy.mock.calls.some((c) => String(c[0]).includes("[crm] ALERT"))).toBe(true);
    });

    it("records skipped when the Notion settings are missing", async () => {
      delete process.env.NOTION_TOKEN;
      const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});
      await post(base);
      expect(lead.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ crmStatus: "skipped:notion_not_configured" }) })
      );
      expect(errSpy.mock.calls.some((c) => String(c[0]).includes("NOTION_TOKEN"))).toBe(true);
    });
  });
});
