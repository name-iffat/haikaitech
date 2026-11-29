# Website audit pilot

The Malaysian intake week starts Monday at midnight in Asia/Kuala_Lumpur. The direct EN/BM form and the Business Toolkit use the same D1 queue. The system accepts three websites per week and deduplicates by hostname within that week.

## Release order

1. In the Business Toolkit project, apply migration `0003_website_audit_requests.sql` to the environment that will receive the pilot. Confirm that `DB`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `ADMIN_EMAIL` are configured for that environment.
2. Release the Toolkit first. The new public endpoint is `POST /api/website-audits`. For the main site, leave `PUBLIC_AUDIT_ENDPOINT` unset to use the Toolkit production endpoint. For an isolated preview, point it at that environment's endpoint and allow only the preview origin there.
3. Release the portfolio after the Toolkit intake is ready. Existing audit leads remain in the previous Toolkit data. The three-slot cap starts with rows in the new queue.

## Review checklist

- Open the submitted public URL on mobile. Follow the quote or WhatsApp path up to the point where submitting would send the business an enquiry.
- Check whether the site shows recent projects, service areas and a clear next action. Record any relevant page speed or local search issue you can demonstrate.
- Choose up to three findings based on the impact on enquiries. Write the page and observation, the impact, a self-check and the first fix. Report only observations you checked.
- Reply by email. Include the project WhatsApp link if the owner wants to discuss changes.

### One-page email

**Subject** — Website review for [business or domain]

Hi [name],

I reviewed your site on mobile and checked how a potential customer finds your work and asks for a quote. Here are the changes I would look at first.

1. **[Finding]** — [What I observed and on which page]. [Why it matters]. [How you can check it]. [First improvement].
2. **[Finding]** — [Observation, impact, self-check and first improvement].
3. **[Finding]** — [Observation, impact, self-check and first improvement].

If you would like to go over any finding, [message HaikaiTech on WhatsApp](https://wa.me/60147533499).

Iffat, HaikaiTech

## Review queue and pilot metrics

Use the audit notification email or query the queue in the Toolkit D1 database. The queue remains the record of accepted requests if an email fails.

```sql
SELECT id, website, email, locale, source, created_at
FROM website_audit_requests
WHERE completed_at IS NULL
ORDER BY week_start, slot;
```

After sending the review, mark the request complete. Use the same reference to record when the enquiry becomes qualified or receives a quotation.

```sql
UPDATE website_audit_requests
SET completed_at = COALESCE(completed_at, datetime('now'))
WHERE id = '<audit reference>';

UPDATE website_audit_requests
SET qualified_at = COALESCE(qualified_at, datetime('now'))
WHERE id = '<audit reference>';

UPDATE website_audit_requests
SET quoted_at = COALESCE(quoted_at, datetime('now'))
WHERE id = '<audit reference>';
```

At the end of two weeks, compare accepted requests, completed audits, qualified enquiries and quotations. Use the time between `created_at` and `completed_at` to decide what turnaround to publish.
