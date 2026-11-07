# EverWelcomed Sales Blueprint

Built from your Etsy listings (uploaded Nov 7, 2026) and the Sellbird repo (github.com/ethanplusai/sellbird).

---

## 1. What you sell (the "training")

| Product line | Your listings | Price |
|---|---|---|
| **Shirt designs (PNG for DTF/sublimation)** | Soy to the World, Cider & Sweaters Society, Merry Mixology | $2.50 to $3.50 |
| **Editable Canva invitations** | Sprinkled with Love baby shower, Oh Boy baby shower, Luxury Wedding Suite Bundle (60 templates) | $2.50 to $8.99 |
| **Interactive digital invites** | First Trip Around the Sun (balloon pop, 1st birthday) | $3.00 |
| **Printable games** | Thanksgiving Table Club (6 games) | $2.99 |
| **Interactive digital gifts** | Museum of Us (anniversary), Baby Time Capsule (opens at 18) | $4.50 to $9.99 |
| **Kids' interactive activities** | The Lost Christmas Stars (13 activities, ages 3 to 6) | $4.50 |

**What makes you different:** most Etsy sellers make flat printables. You make **interactive** pieces: balloon-pop invites, a time capsule, a "museum" gift, read-aloud kids' games. That's your edge. Lead with it everywhere.

**Two honest problems:**
- **Your interactive items are priced too low.** At $4.50, the Museum of Us costs about the same as a basic flat printable. Interactive digital gifts on Etsy commonly sell for **$9 to $20**. **Test raising the Museum to $9.99 and the Time Capsule to $14.99.**
- **Digital at $2.50 to $3.50 needs huge volume.** After Etsy fees you keep roughly $2 a sale. Selling to businesses (Part 2) is how you get **$30 to $100 orders** instead.

---

## 2. Part A: Selling to businesses with Sellbird

**Sellbird only finds businesses.** It searches Google and Maps, reads each site, finds the owner, checks their email, writes a short personal email, and waits for **you** to approve it. So we point it at businesses that would **buy your designs over and over**.

### The 5 target buyers (ranked)

| # | Who | What they buy from you | Your price | Why they'd say yes |
|---|---|---|---|---|
| **1** | **Custom t-shirt / DTF / screen print shops** | Seasonal design packs with a commercial license | **$49 pack of 25** or **$29/mo** for 15 new designs | They need fresh holiday designs every season and most don't have a designer |
| **2** | **Newborn & family photographers** | Branded Baby Time Capsule / Museum of Us for their clients | **$39 per client** or **$99/mo unlimited** | A high-value gift or upsell they can deliver in minutes |
| **3** | **Wedding venues & event planners** | Invitation suites with the venue's name & address built in | **$79 one-time** | Every guest sees their venue brand |
| **4** | **Kids' party venues** (play gyms, trampoline parks) | First Trip / kids birthday invites pre-filled with their address | **$79 one-time** | Parents get invites at booking, the venue gets free promotion |
| **5** | **Preschools & daycares** | Lost Christmas Stars classroom license | **$19/class, $49/center** | No-prep holiday activities that read aloud |

**Start with #1 and #2.** Print shops buy all year and photographers have money for client gifts. Add #3 to #5 once the first two work.

### Which Sellbird "signals" to turn on

Signals are the clues Sellbird reads on each business's website to decide who's worth emailing. Turn on these (all free):

| Signal | Why it matters for you |
|---|---|
| `RUNNING_META_ADS` / `RUNNING_GOOGLE_ADS` | They spend money to sell, so they have budget |
| `TECH_STACK` | Shopify/WooCommerce print shops sell online and need designs constantly |
| `BLOG_STALE` | Their content has gone quiet, so they're busy and could use outside help |
| `HIRING_ROLE` | Hiring a graphic designer or social media person = **perfect timing** |
| `REVIEW_RATING` / `REVIEW_COUNT` | Busy, well-reviewed shops have the most customers to sell to |
| `DECISION_MAKER_TITLE` / `LIKELY_OWNER` | Make sure you're emailing the owner, not a front-desk inbox |
| `EMAIL_STATUS` | Only email addresses that actually work |

**Best target group to build in the dashboard:**

```
Print shop  AND  running Meta ads  AND  (Shopify OR WooCommerce)
```

### Example emails (written to follow Sellbird's rules)

**Print shops**

> **Subject:** holiday shirt designs
>
> Saw your shop's holiday tees on Instagram. Curious how you handle new seasonal designs each year, in-house or outsourced?
>
> YOUR_NAME, EverWelcomed

> **Email 2:** A lot of print shops run out of fresh designs right around Q4. I make seasonal shirt designs ready for DTF and screen printing, with a commercial license. Want me to send 3 watermarked ones that fit your customers?

> **Email 3:** Should I reach out to someone else about designs, or is this you?

**Photographers**

> **Subject:** for your newborn clients
>
> Your newborn galleries are beautiful. Do you give clients anything after the session besides the photos?
>
> YOUR_NAME, EverWelcomed

> **Email 2:** I make an interactive baby time capsule. Parents add letters, voice notes and photos, and it unlocks on the baby's 18th birthday. Photographers gift it with their own logo on it. Want me to make one sample with your studio name?

**Venues**

> **Subject:** your venue on invites
>
> Couples booking with you send out a lot of invitations. Does your venue's name end up on any of them?

### Sellbird setup, step by step

| Step | What to do | Cost |
|---|---|---|
| 1 | **Buy a separate domain** (e.g. `everwelcomedstudio.com`). Never cold-email from your main Gmail. | ~$12/yr |
| 2 | **Google Workspace** on that domain | ~$7/mo |
| 3 | **Warm up the inbox for 14 days** (Sellbird recommends TrulyInbox) | ~$20/mo |
| 4 | **Get a PO box or virtual mailbox** for the legally required footer address | ~$10/mo |
| 5 | Install Sellbird (needs Claude Pro/Max): `git clone`, then open Claude Code and say **"set up Sellbird for me"** | $0 extra |
| 6 | Copy `sellbird.local.yaml` and `email_rules.md` from this folder into Sellbird (paths below) | $0 |
| 7 | Find businesses with **Serper** (2,500 free searches). The free OpenStreetMap option barely covers print shops and photographers. | $0 to start |
| 8 | Turn on the signals above, approve every email in the Outbox | $0 |

**Commands to copy:**

```bash
git clone https://github.com/ethanplusai/sellbird.git
cd sellbird
cp /path/to/sellbird.local.yaml ./sellbird.local.yaml
cp /path/to/email_rules.md ./skills/email_rules.md
claude
```

Then type: **set up Sellbird for me**

> **Why not `sellbird train` on your Etsy link?** Etsy blocks automated readers, so training on the shop URL won't work. The `sellbird.local.yaml` in this folder **is** the training, written from your listings.

### Taking payment outside Etsy

**Business orders shouldn't go through Etsy:** a $49 commercial license doesn't fit an Etsy listing well, and Etsy takes a cut. Use **Stripe Payment Links** or **Payhip** and deliver files by email.
**Etsy rule:** never send your *Etsy buyers* off Etsy. Emailing businesses you found yourself is fine.

### What to expect (realistic numbers)

| | Per month (after warmup) |
|---|---|
| Emails sent | ~600 (about 30/weekday) |
| Replies (2 to 5%) | 12 to 30 |
| Paying customers (about 1 in 4 replies) | **3 to 8** |
| Revenue at $49 to $99 each | **~$150 to $800** in month 1, growing with monthly subscribers |

**Timing note:** if you start warmup today (Nov 7), your first emails go out around **Nov 21**. That's late for Christmas designs, so pitch print shops on **Valentine's, St. Patrick's and spring** designs, and pitch photographers and venues right away (they aren't seasonal).

---

## 3. Part B: Reaching shoppers who are actively searching

Sellbird can't do this part. Shoppers looking for items like yours are on **Etsy search and Pinterest**, so that's where you meet them.

### Etsy SEO fixes

| Fix | How |
|---|---|
| **Use all 13 tags** on every listing | Mix in long phrases buyers type: "editable baby shower invite", "interactive birthday evite", "digital anniversary gift for him" |
| **Put the main keyword first in titles** | Your titles are good. Keep the most-searched phrase in the first 40 characters |
| **Video on every listing** | You already have this. Keep it up, Etsy pushes listings with video |
| **Bundle** | "Baby Shower Bundle: invite + games + thank-you card" at $9.99 raises your average order |
| **Get reviews** | Send a short thank-you message with every download and ask for a review |
| **Etsy Ads** | Start at **$2/day** on only your 3 best sellers. Cut anything that hasn't sold after 2 weeks |

### Pinterest (your #1 free traffic source)

Pinterest users are **planning** baby showers, weddings and birthdays, which is exactly what you sell.

- **Create a free business account** and claim your Etsy shop
- **5 pins a day** (use Canva to make 3 to 4 pin designs per listing)
- **Boards:** Baby Shower Ideas, First Birthday Themes, Wedding Invitations, Christmas Kids Activities, Funny Christmas Shirts
- **Pin 45 days before each season**

### Seasonal calendar (from today)

| When | Push these |
|---|---|
| **Now to Nov 25** | Thanksgiving Table Club, Cider & Sweaters |
| **Now to Dec 20** | Merry Mixology, Soy to the World, Lost Christmas Stars, Christmas kids pack |
| **Dec 26 to Feb 10** | Museum of Us (Valentine's), Wedding Suite (engagement season) |
| **Jan to Mar** | Wedding bundle (planning season), print-shop pitch for spring designs |
| **All year** | Baby shower invites, First Trip birthday, Baby Time Capsule |

**New products to add next** (they match what you already do well):
- Valentine's interactive "Open When" letters (launch by Dec 26)
- Gender reveal interactive invite (scratch-off or balloon pop)
- Christmas Eve box printable for families

---

## 4. Your 30-day action plan

| Week | Do this |
|---|---|
| **Week 1** | Buy domain + Workspace, start warmup, get PO box, raise Museum/Time Capsule prices, set up Pinterest |
| **Week 2** | Install Sellbird, load the config, run discovery (Phoenix metro), turn on signals. Make your sample packs (3 watermarked shirt designs + 1 sample time capsule). Set up Stripe Payment Links |
| **Week 3** | First emails go out (5/day, rising). Approve each one. Pin daily. Start Etsy Ads at $2/day |
| **Week 4** | Answer replies fast (same day). Send samples. Check results, then expand to more cities (Tucson, Las Vegas, Dallas) |

---

## Files in this folder

| File | What it is | Where it goes |
|---|---|---|
| `BLUEPRINT.md` | This plan | Keep for yourself |
| `sellbird.local.yaml` | Sellbird config trained on your store | `sellbird/sellbird.local.yaml` |
| `email_rules.md` | How Sellbird writes your emails | `sellbird/skills/email_rules.md` |

**Before running, replace every `YOUR_...` in `sellbird.local.yaml`**: your name, sending email, domain and PO box.
