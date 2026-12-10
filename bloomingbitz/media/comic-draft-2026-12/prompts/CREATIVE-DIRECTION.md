# BloomingBitz comic draft — creative direction and generation prompts

Draft only. Live files in `bloomingbitz/media/comic/` were not replaced.

## Style (all generated panels)

Premium graphic-novel panel, 4:3, painterly ink-and-wash on warm cream paper. Espresso ink, terracotta and peach. Mature, not childish. Authentic South Asian family matching `bloomingbitz-story-characters.jpg` and live `01.jpg`–`08.jpg`.

- Daughter: mid-40s, curly dark hair with silver, pearl drop earrings, camel ribbed sweater.
- Mother: grey bun, glasses, gold earrings, cream cardigan, sage dress.
- Father: grey hair and beard, glasses, rust jacket, cream shirt, brown trousers.

Speech bubbles: cream, handwritten comic lettering, exact specified dialogue only. No panel titles inside the art.

## Product identity gap

The yellow heart from the introductory video cannot be mapped to Thank You, Proud of You, or Love You Always from `screenshot-send-choose.jpg` (those cards show wordmarks/icons, not revealed artwork). Sender UI therefore omits any Bloom title. Header kept: authentic “Make it personal”. Heart artwork is used only on the recipient walk.

## Panel treatments

| Panel | Method | Dialogue |
|---|---|---|
| 1 | Retained live `bloomingbitz/media/comic/01.jpg`, upscaled to 1600×1200 | Have you been going for your walks? |
| 2 | Regenerated from live 02 + character sheet | We'll start tomorrow, dear! |
| 3 | Regenerated from live 03 + character sheet | What if I gave them something to look forward to? |
| 4 | Scene preserved; sender UI as a cream comic inset (not a pasted phone) | I'll send them a Bloom! |
| 5 | Sofa scene preserved; Start screen as a compact inset callout | Look! She sent us a surprise to uncover! |
| 6 | Couple walking; three heart-reveal stages as separate path-level insets | Every step reveals a little more! |
| 7 | Couple + personal-message card as an integrated story close-up | (message on card, no extra bubble) |
| 8 | Regenerated bench scene; no video call; no walking stick | Shall we go again tomorrow? |

## Generation prompts (abbreviated)

**02:** Same elderly couple as live 02; mother holds a modern iPhone to her ear; tea; sofa; exact bubble “We'll start tomorrow, dear!”; relaxed not lazy.

**03:** Same daughter as live 03; camel sweater; thoughtful optimism; phone dark on table; exact bubble “What if I gave them something to look forward to?”

**04:** Same daughter; over-shoulder gift mood; one phone; exact bubble “I'll send them a Bloom!” — then sender screenshot composited on the handset.

**05:** Same couple as live 05; delight; exact bubble “Look! She sent us a surprise to uncover!” — then Start screen composited.

**06:** Same park walk as live 06; couple looking at each other; exact bubble “Every step reveals a little more!” — then three authentic heart-reveal frames in a cream inset.

**07:** Quiet autumn climax; couple together; personal message card composited: “Mum & Dad, every step you take together makes me happy. Love you! ❤️”

**08:** Park bench; holding hands; phone unused on bench; no daughter on screen; no stick; exact bubble “Shall we go again tomorrow?”

## Product references composited

- Sender: reconstructed from `bloomingbitz/media/screenshot-send-write.jpg` (chrome, helper copy, Create Bloom). Bloom name/infinity removed. Comic message inserted. Ad error omitted.
- Start: rebuilt from video `01-start` without tutorial bubble, arrow, or cursor. Beebee from `beebee-waving.png`. Logo from `logo.png`.
- Walk inset: video frames `02-early-reveal`, `04-later-reveal`, `05-near-complete` (partial frame skipped because tutorial text could not be fully removed).
- Message: video `07-personal-message` card, flowers, Back to Bloom, envelope; sample copy replaced with the comic message.

Tutorial bubbles and cursors from the video were excluded.

## Inset language (panels 4–7)

Product UI is a cream paper callout with an espresso/terracotta rounded frame — a comic storytelling close-up, not a photoreal iPhone overlay.

- **04:** Daughter holds her phone and composes; sender “Make it personal” screen is a cream inset to the right. Bubble: “I'll send them a Bloom!”
- **05:** Parents look together at a shared phone; Start screen is a compact callout. Bubble: “Look! She sent us a surprise to uncover!”
- **06:** Full-figure walking couple (legs visible). Right-side cream inset holds three equal artwork-only frames (early / later / near-complete yellow heart), no UI chrome, subtle arrows between stages.
- **07:** Couple reads a phone together; blue personal-message card is a story close-up on the right.

## Narrative captions (HTML only)

Speech stays in the panel art. Draft `preview.html` figcaptions are narrative, not repeated dialogue:

1. Like many of us, she worries about her parents staying active.
2. They know walking is good for them. Finding the motivation is another matter.
3. Sometimes, a little love is all the motivation we need.
4. With BloomingBitz, she sends a beautiful artwork with a heartfelt personal message.
5. A special gift awaits them. All they need to do is start walking.
6. With every step, a hidden artwork gradually comes to life.
7. As they walk, a personal message from their daughter is unlocked.
8. What began as a gentle encouragement becomes something they look forward to together.

Live `bloomingbitz/index.html` and production `media/comic/` are unchanged.
