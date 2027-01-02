# Weekly blog post

Tal, 2 January 2027: "our blog looks like its not updated often either. can we do 1 per week?" One new post every Friday, published without asking for approval (his standing wish for blog posts).

## Rules
1. One question a real buyer asks, or something that changed. Check the titles in `blog_posts` first: never a second post on the same question; improve the old one instead.
2. Every price, date, count and rule comes from a page actually read, with the link beside it. Our own numbers (listings, deposit plans, county records) are the best material: nobody else has them. Say the date they were counted.
3. 600 to 1,200 words, plain words, answer first ("Quick answer" block), one table if it helps, links to our listings and tools. No advice on what to buy, no price forecasts, no describing who lives in an area.
4. First post of each month: "Miami New Condo Update: <Month Year>", from `src/content/development-news.json` and `src/lib/progress.ts`.
5. Cover: our own listing image of a project in the post, a different one from recent posts. Title 60 characters or fewer, description 160 or fewer.
6. Publish: insert one row in `blog_posts` (title, slug, content, excerpt, metaTitle, metaDescription, targetKeyword, featuredImage, publishedAt, updatedAt = now()). Then `node scripts/bump-data-version.mjs > /tmp/bump.txt`, types, tests, build, `scripts/audit-pages.mjs`, look at the post and /blog at 1440 and 390, push, confirm live.

## Topics, in order
1. 8 January: What 58 new Miami condos ask you to pay before closing (patterns by area and price, from `src/lib/deposits.ts`; link the schedules page, do not repeat its table).
2. New Miami condos that allow short-term rentals, and the rules to check.
3. What condo fees are in new Miami buildings, from published budgets.
4. First Friday of February: Miami New Condo Update, February 2027.
5. How long new Miami condos really take, from first announcement to keys. Totals only: no list of late projects (Tal has not approved one).
6. New condos within walking distance of Metrorail, Metromover and Brightline.
7. Buying from Canada: taxes, financing and closing on a new Florida condo.

## Log
- 2 January 2027: Miami New Condo Update: January 2027 (/blog/miami-new-condo-update-january-2027).
