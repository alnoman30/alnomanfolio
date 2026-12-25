/* THE TEXTS OF EVERY TOOL PAGE (components/pages/ToolPage.tsx), one entry per tool of lib/tools.ts.
   The order on the page: lead → how it works (next to the title) → the tool → how to → what you can do →
   what it is → more about it → questions. The questions also go into the structured data. */
import type { ToolIconName } from "@/components/tools/ToolIcon";
import type { ToolSlug } from "./tools";

type QuickStep = [icon: ToolIconName, text: string];

export type ToolContent = {
  /** <title> and description for search engines */
  seo: { title: string; description: string };
  /** one or two sentences under the name */
  lead: string;
  /** "How it works": three short steps next to the title, each with the icon of what you do in it */
  quick: [QuickStep, QuickStep, QuickStep];
  /** the promise with the lock: a short first sentence (set bold), then the rest */
  privacy: [string, string];
  howTo: { title: string; intro: string; steps: string[] };
  can: string[];
  what: { title: string; text: string[] };
  more: { title: string; text: string[] };
  faq: { q: string; a: string }[];
};

const FILES_STAY: [string, string] = ["Your files stay on your device", "Nothing is uploaded to a server."];
const TEXT_STAYS: [string, string] = ["Everything runs in your browser", "What you paste here is never sent anywhere."];
const NO_ACCOUNT: [string, string] = ["Runs in your browser", "No account, nothing to install."];

export const TOOL_CONTENT: Record<ToolSlug, ToolContent> = {
  "svg-optimizer": {
    seo: {
      title: "SVG Optimizer: Compress SVG Files | Abdullah Al Noman",
      description: "Make SVG files smaller without changing how they look. Clean up exports from Figma or Illustrator, compare before and after, and download them one by one or as a ZIP.",
    },
    lead: "Clean the leftovers out of your SVG files and make them smaller, without changing how they look.",
    quick: [["upload", "Drop your SVG files, or paste the code"], ["sliders", "Check the picture and adjust the options"], ["download", "Copy the code or download the files"]],
    privacy: FILES_STAY,
    howTo: {
      title: "How to optimize an SVG",
      intro: "Icons and logos exported from a design app carry a lot that no browser needs: comments, layer names, empty groups and numbers with ten decimals. This tool takes all of that out in a second.",
      steps: [
        "Drop one or more SVG files on the box, or choose Paste code if you only have the markup.",
        "Look at the size before and after, and switch the preview between Before and After to compare the drawing.",
        "Lower the decimals to save more. If a curve starts to look rough, go one step back up.",
        "Copy the clean code into your project, or download the files. Several files come as one ZIP.",
      ],
    },
    can: [
      "Optimize as many SVG files as you like in one go",
      "Compare the drawing before and after in the preview",
      "Choose how many decimals the paths keep",
      "Remove titles, scripts, or the fixed width and height",
      "Keep IDs that your CSS or JavaScript needs",
      "Get code on one line, or readable code with line breaks",
    ],
    what: {
      title: "What is an SVG optimizer?",
      text: [
        "An SVG is a drawing written as text. Design apps write far more text than the drawing needs, because they also store information for themselves. An SVG optimizer reads the file, removes what has no effect on the picture and writes the rest in the shortest way.",
        "This one uses SVGO, the open source optimizer that many build tools use as well, and runs it right in your browser.",
      ],
    },
    more: {
      title: "Compress SVG files online for faster pages",
      text: [
        "Smaller SVGs help most when they are used often: an icon set in the header, a logo on every page, or drawings placed directly in the HTML. The markup gets shorter, the page loads less, and the code is much easier to read when you have to change a color later.",
        "The file you added is never changed. The optimized version is a new file with .min.svg at the end of its name, so you can always go back.",
      ],
    },
    faq: [
      { q: "Does optimizing change how my SVG looks?", a: "It should look the same. Only the number of decimals can change a shape, and at the default of 3 the difference is far too small to see. Use the Before and After buttons to check." },
      { q: "When should I keep the IDs?", a: "Turn on Keep IDs when your CSS, JavaScript or an animation points to an ID inside the SVG. Without it, unused IDs are removed and the others get short names." },
      { q: "What does removing width and height do?", a: "The drawing keeps its proportions through its viewBox but has no fixed size any more, so you can set the size in CSS. That is handy for icons." },
      { q: "Can I optimize many files at once?", a: "Yes. Drop them together, every file gets the same options, and the button at the bottom downloads them all as one ZIP." },
      { q: "Why did my file hardly get smaller?", a: "It was probably optimized before, or it holds a photo. A photo inside an SVG stays as it is: convert it to WebP and use it as a normal image instead." },
    ],
  },

  "base64-encoder-decoder": {
    seo: {
      title: "Base64 Encoder and Decoder | Abdullah Al Noman",
      description: "Encode text or files to Base64 and decode Base64 back to text, images or files. Supports data URLs, URL-safe Base64, emoji and every language. Free, in your browser.",
    },
    lead: "Turn text and files into Base64, and Base64 back into text, images and files.",
    quick: [["swap", "Choose Encode or Decode"], ["text", "Type, paste or drop a file"], ["copy", "Copy the result or save it as a file"]],
    privacy: TEXT_STAYS,
    howTo: {
      title: "How to encode and decode Base64",
      intro: "The result is there while you type, so there is no button to press. The round button between the two fields switches direction and takes your result along.",
      steps: [
        "Choose Encode to make Base64, or Decode to read it.",
        "Type or paste your text. To encode an image, a font or any other file, switch from Text to File.",
        "Pick a format if you need one: URL-safe, lines of 76 characters, or a complete data URL.",
        "Copy the result, or save it. Base64 that holds an image or a file is shown as one and can be downloaded.",
      ],
    },
    can: [
      "Encode text in any language, with emoji",
      "Encode files up to 50 MB, such as images, fonts and PDFs",
      "Make a data URL that is ready for HTML or CSS",
      "Read URL-safe Base64, with or without = at the end",
      "See an image that is hidden in Base64 and save it",
      "Find out why a Base64 text is not valid",
    ],
    what: {
      title: "What is Base64?",
      text: [
        "Base64 writes any data with 64 plain characters: letters, digits, + and /. It exists because some places only accept text. An email attachment, an image inside a CSS file and the parts of a JSON Web Token all travel as Base64.",
        "Three bytes become four characters, so Base64 is about a third larger than the original. It is a way to write data, not a way to hide it: anyone can decode it.",
      ],
    },
    more: {
      title: "Base64 to image, and image to Base64",
      text: [
        "Drop a small icon here, turn on As data URL and paste the result straight into an img tag or a CSS background. For small images this saves a request. For large ones a normal file is better, because Base64 makes them bigger and browsers cannot cache them on their own.",
        "The other way round works too: paste a data URL from a website's code, and the image appears with its type and size.",
      ],
    },
    faq: [
      { q: "Is Base64 encryption?", a: "No. Base64 has no key and no secret, everybody can turn it back. Never use it to protect a password or private data." },
      { q: "What is URL-safe Base64?", a: "The normal characters + and / have a meaning of their own in a web address. URL-safe Base64 writes - and _ instead and leaves out the = at the end. The decoder here reads both kinds." },
      { q: "Why do some tools show strange characters for my text?", a: "They read the bytes as single letters. This tool uses UTF-8 both ways, so Bangla, Arabic, Chinese and emoji come back exactly as they were." },
      { q: "How do I use the result in HTML?", a: "Encode the image with As data URL turned on, then use the whole result as the source: <img src=\"data:image/png;base64,…\">." },
      { q: "How large can a file be?", a: "Up to 50 MB here. For a long result only the first 100,000 characters are shown, but Copy and Save always give you all of it." },
    ],
  },

  "code-to-screenshot": {
    seo: {
      title: "Code to Screenshot: Clean Code Images | Abdullah Al Noman",
      description: "Turn code into a clean, sharp image for posts, slides and docs. Syntax colors for over 20 languages, themes, backgrounds and PNG export up to 4x. No sign-up, no watermark.",
    },
    lead: "Turn a piece of code into a clean picture for your posts, slides and docs.",
    quick: [["code", "Paste your code and choose the language"], ["palette", "Pick a theme, a background and the size"], ["image", "Copy the image or download it as PNG"]],
    privacy: ["The picture is drawn in your browser", "Your code is never sent anywhere."],
    howTo: {
      title: "How to turn code into an image",
      intro: "A real screenshot of your editor is often blurry, badly cropped and full of side panels. This tool draws the code itself, so the picture is sharp and shows only what matters.",
      steps: [
        "Paste your code, or drop a file on the field. The file name becomes the title.",
        "Choose the language, or leave it on Detect it, and pick a theme.",
        "Set the background, the space around the window, the text size and the corners.",
        "Copy the image and paste it into your post, or download it as a PNG in 1x, 2x or 4x.",
      ],
    },
    can: [
      "Color the code of over 20 languages, from HTML to Rust",
      "Choose from six themes, four dark and two light",
      "Use a gradient, your own color or no background at all",
      "Show or hide line numbers, window dots and the shadow",
      "Export sharp PNG images up to four times the size",
      "Copy the picture straight to the clipboard",
    ],
    what: {
      title: "What is a code screenshot tool?",
      text: [
        "It draws your code as an image, with colors, a frame and a background. LinkedIn, X and Instagram do not show code as code: it loses its spaces and its colors. A picture keeps both and looks the same on every phone.",
        "What you see in the preview is what you get. The preview and the download are drawn by the same code, only at a different size.",
      ],
    },
    more: {
      title: "Better code images for social media and slides",
      text: [
        "Short code works best. Around ten lines can be read on a phone without zooming, so cut everything that does not help the point you want to make. A larger text size and less space around the window help as well.",
        "Choose 2x for posts and chats, and 4x for print or a big screen. Add the code as text too, in the description or the first comment, so people can copy it and screen readers can read it.",
      ],
    },
    faq: [
      { q: "Is there a watermark?", a: "No. The picture only shows your code and what you turned on yourself." },
      { q: "Which size should I download?", a: "2x is right for almost everything. Take 4x for print and large screens, and 1x when the file has to be small." },
      { q: "Can I get a transparent background?", a: "Yes. Choose See-through as the background, and the PNG has only the window with your code." },
      { q: "Why does Copy image not work in my browser?", a: "Some browsers do not let a website put pictures on the clipboard. Download the PNG instead, it is the same picture." },
      { q: "Can I use it for a whole file?", a: "You can, but a very long picture is hard to read. When an image gets too large for the browser, it is saved a little smaller. A few lines make a better picture." },
    ],
  },

  "css-gradient-generator": {
    seo: {
      title: "CSS Gradient Generator | Abdullah Al Noman",
      description: "Make linear, radial and conic CSS gradients with a live preview. Drag color stops, set opacity, mix in OKLCH and copy the CSS or Tailwind class. Free, no sign-up.",
    },
    lead: "Build linear, radial and conic gradients by eye, then copy the finished CSS or Tailwind class.",
    quick: [["shapes", "Choose linear, radial or conic"], ["palette", "Set the colors and drag them into place"], ["copy", "Copy the CSS or the Tailwind class"]],
    privacy: NO_ACCOUNT,
    howTo: {
      title: "How to make a CSS gradient",
      intro: "Writing a gradient by hand is mostly guessing numbers. Here you see every change at once and only copy the code when it looks right.",
      steps: [
        "Start from one of the examples, press Surprise me, or keep the gradient that is there.",
        "Choose the type and set the angle. Radial and conic gradients also have a center you can move.",
        "Click the bar to add a color, drag its handle to move it, and set its opacity if it should be see-through.",
        "Copy the CSS into your stylesheet, or take the class for Tailwind CSS.",
      ],
    },
    can: [
      "Make linear, radial and conic gradients",
      "Add as many colors as you like and drag them into place",
      "Give every color its own opacity",
      "Mix colors in sRGB, OKLab or OKLCH",
      "Reverse a gradient or start from a random one",
      "Copy plain CSS or a Tailwind CSS class",
    ],
    what: {
      title: "What is a CSS gradient?",
      text: [
        "A gradient is a smooth change from one color to another that the browser draws by itself. It needs no image file, stays sharp on every screen and can be changed with one line of code.",
        "A linear gradient runs along a line, a radial one grows out of a point, and a conic one turns around a point like the hand of a clock. In CSS a gradient counts as an image, so it goes into background or background-image, not into background-color.",
      ],
    },
    more: {
      title: "Smoother gradients with OKLab and OKLCH",
      text: [
        "Between two strong colors, such as blue and yellow, a normal gradient often turns grey in the middle. That comes from mixing in sRGB. OKLab mixes colors closer to the way we see them, and OKLCH goes around the color wheel, which keeps the middle bright.",
        "All current browsers understand both. The CSS here also starts with one plain color, so a very old browser still shows a background.",
      ],
    },
    faq: [
      { q: "How do I use a gradient for text?", a: "Put the gradient on the text as its background, then add background-clip: text and color: transparent. The gradient is then only visible inside the letters." },
      { q: "Why is there a plain color in the first line of the CSS?", a: "It is a fallback. A browser that does not know the gradient skips the second line and keeps the color." },
      { q: "Does the Tailwind class work in version 3 and 4?", a: "Yes. It uses an arbitrary value in square brackets, which both versions understand." },
      { q: "How do I remove a color?", a: "Press the cross next to it in the list, or select its handle on the bar and press Delete. Two colors always stay, because a gradient needs them." },
      { q: "Do gradients slow a page down?", a: "Hardly. They are drawn by the browser and need no download. Only very large gradients that move all the time can cost some speed on slow phones." },
    ],
  },

  "json-formatter": {
    seo: {
      title: "JSON Formatter and Validator | Abdullah Al Noman",
      description: "Format, validate and minify JSON online. See the exact line and reason of every error, browse big files as a tree, sort keys and keep long numbers intact.",
    },
    lead: "Make JSON readable, find the mistake in it, or squeeze it onto one line.",
    quick: [["braces", "Paste your JSON or open a file"], ["sliders", "Choose the spacing, or Minify"], ["copy", "Copy the result or save it"]],
    privacy: TEXT_STAYS,
    howTo: {
      title: "How to format JSON",
      intro: "Paste an API response, a config file or a log line. It is checked while you type, and the clean version stands right next to it.",
      steps: [
        "Paste your JSON into the left field, drop a .json file on it, or press Open file.",
        "Choose 2 spaces, 4 spaces or tabs. Minify removes every space and line break.",
        "If something is wrong, the line is marked and the message says what to fix. Show me jumps to the spot.",
        "Read the result as code or as a tree, then copy it or save it as a file.",
      ],
    },
    can: [
      "Format JSON with 2 spaces, 4 spaces or tabs",
      "Minify JSON for production",
      "See the line, the column and the reason of an error",
      "Fold and unfold big data in the tree view",
      "Sort all keys from A to Z",
      "Keep very long numbers exactly as they are",
    ],
    what: {
      title: "What is a JSON formatter?",
      text: [
        "JSON is the format most apps and APIs use to exchange data. Computers send it on one long line, which is hard to read. A formatter adds line breaks and spaces, so you can see what belongs together. The data itself stays the same.",
        "This one is a validator as well. It follows the JSON standard and tells you about missing commas, wrong quotes, comments and keys that appear twice.",
      ],
    },
    more: {
      title: "JSON validator that explains the error",
      text: [
        "Most errors come from three habits of JavaScript: a comma after the last item, single quotes, and keys without quotes. All three are fine in JavaScript and wrong in JSON. Here the message names the problem in plain words instead of \"unexpected token\".",
        "Many formatters also change your data without telling you, because JavaScript rounds numbers with more than about 16 digits. Order numbers and IDs are often longer. This tool copies every number exactly as you typed it.",
      ],
    },
    faq: [
      { q: "Is it safe to paste private data?", a: "The JSON is read by your own browser and is not sent to a server. It is also not saved, so it is gone when you close or reload the page." },
      { q: "Why is my JSON not valid?", a: "Look at the marked line. The usual reasons are a comma after the last item, single quotes, a key without quotes, or a comment. JSON allows none of them." },
      { q: "What is the difference between format and minify?", a: "Format adds spaces and line breaks for people. Minify removes them for computers, which makes the file smaller. The data is the same." },
      { q: "Can it open large files?", a: "Yes, files of a few megabytes work on a normal computer. For a very long result only the first part is shown, but Copy and Save always give you all of it." },
      { q: "Does sorting change my data?", a: "It only changes the order of the keys, and that order has no meaning in JSON. Lists keep their order, because there it matters." },
    ],
  },

  "pdf-page-reorder": {
    seo: {
      title: "PDF Page Reorder: Rearrange PDF Pages | Abdullah Al Noman",
      description: "Rearrange the pages of a PDF by dragging them. Rotate or remove pages, add pages of another PDF and save a new file. Free, no sign-up, nothing is uploaded.",
    },
    lead: "Drag the pages of a PDF into the right order, turn or remove some, and save a new file.",
    quick: [["file", "Select or drop your PDF file"], ["reorder", "Drag the pages into the right order"], ["download", "Save the new PDF"]],
    privacy: FILES_STAY,
    howTo: {
      title: "How to reorder PDF pages",
      intro: "Scanned the pages in the wrong order, or need the last page first? You see every page as a small picture, so you can put them right without counting.",
      steps: [
        "Drop your PDF on the box or select it. Every page appears as a small picture.",
        "Drag a page to its new place. On a phone, rest your finger on the page for a moment and then move it.",
        "Rotate or remove pages with the buttons under them. For a long PDF you can type the order, such as 3, 1, 5-9.",
        "Press Save new PDF. Your original file stays as it was.",
      ],
    },
    can: [
      "Move pages by dragging, with the arrows or by typing the order",
      "Rotate single pages, or all of them at once",
      "Remove pages you do not need",
      "Add the pages of another PDF",
      "Reverse the whole order with one click",
      "Keep text sharp and searchable, the quality does not change",
    ],
    what: {
      title: "What is PDF Page Reorder?",
      text: [
        "It is a small PDF editor for one job: putting pages in the right order. The pages themselves are not touched. Text stays text, links keep working, and images are not compressed again.",
        "The new file is written by your own browser. That is why it also works with documents you would not want to upload to a stranger's website, like contracts, certificates or bank papers.",
      ],
    },
    more: {
      title: "Rearrange, rotate and delete PDF pages for free",
      text: [
        "Reverse order is made for scanners that read a stack from the back. If you scanned the front and the back of the pages as two files, add both and type the order you need.",
        "Removed pages are really taken out of the new file, not only hidden. So you can delete a page with private details before you send the rest. Only a bookmark with its name can stay, if your PDF has bookmarks.",
      ],
    },
    faq: [
      { q: "Are my PDFs uploaded?", a: "No. The file is opened and written in your browser. You can load this page, switch off your internet and still work after the first PDF has been opened." },
      { q: "Does the quality change?", a: "No. The pages are moved as they are, nothing is compressed or turned into an image." },
      { q: "Can I merge two PDFs?", a: "Yes. Open the first one, then add another. Its pages come at the end, and you can drag them anywhere." },
      { q: "Why can't I open my PDF?", a: "It is probably locked with a password or protected against changes. Save it without protection in your PDF reader first, then add it again." },
      { q: "Is there a page limit?", a: "There is no fixed limit. It depends on the memory of your device: a few hundred pages are fine on a normal computer, on a phone smaller files work better." },
    ],
  },

  "box-shadow-generator": {
    seo: {
      title: "CSS Box Shadow Generator | Abdullah Al Noman",
      description: "Design CSS box shadows with several layers and a live preview. Start from ready examples, adjust blur, spread and opacity, and copy the CSS or Tailwind class.",
    },
    lead: "Design soft, layered shadows with sliders and copy the CSS when it looks right.",
    quick: [["layers", "Start from a ready shadow"], ["sliders", "Adjust each layer with the sliders"], ["copy", "Copy the CSS or the Tailwind class"]],
    privacy: NO_ACCOUNT,
    howTo: {
      title: "How to make a CSS box shadow",
      intro: "Good shadows are rarely one value. They are two or three soft layers on top of each other, and that is hard to get right in a code editor.",
      steps: [
        "Choose an example that is close to what you want, such as Soft lift or Card.",
        "Set the color of the box and the page to the ones of your own design, because a shadow looks different on every background.",
        "Select a layer and move the sliders. Add another layer for more depth.",
        "Copy the CSS, or the class for Tailwind CSS.",
      ],
    },
    can: [
      "Stack as many shadow layers as you like",
      "Change offset, blur, spread, color and opacity",
      "Make inner shadows with inset",
      "Test the shadow on your own box and page color",
      "Duplicate a layer to make a second version of it",
      "Copy plain CSS or a Tailwind CSS class",
    ],
    what: {
      title: "What is box-shadow in CSS?",
      text: [
        "The box-shadow property draws a shadow around an element. It takes up to four lengths: how far it moves sideways, how far it moves down, how soft it is and how much larger than the box it is. A color comes after them.",
        "Several shadows can stand in one line, separated by commas. The first one lies on top. The word inset puts a shadow inside the box instead of around it.",
      ],
    },
    more: {
      title: "How to get soft shadows that look real",
      text: [
        "Real light makes a small dark shadow close to an object and a large soft one further away. Two or three layers copy that: one with little blur, one with a lot, and a negative spread so the large one does not stick out at the sides.",
        "Pure black often looks dirty. Take a very dark tone of your background color and keep the opacity low, somewhere between 5 and 25 percent.",
      ],
    },
    faq: [
      { q: "What is the difference between blur and spread?", a: "Blur makes the edge of the shadow softer. Spread makes the whole shadow larger, or smaller with a negative number, without making it softer." },
      { q: "How do I put a shadow on one side only?", a: "Move it to that side and use a negative spread of about the same size as the blur. The other sides then stay hidden behind the box." },
      { q: "Can I use it for a PNG with a transparent background?", a: "No, box-shadow follows the box, not the picture in it. Use filter: drop-shadow() for logos and cut-out images." },
      { q: "Do many shadows make a page slow?", a: "A few layers are no problem. Large blurs on many elements that move at the same time can be, so animate opacity or transform instead of the shadow." },
      { q: "Does the shadow change the layout?", a: "No. It is only painted. It takes no space and never pushes other elements away." },
    ],
  },

  "color-contrast-checker": {
    seo: {
      title: "Color Contrast Checker for WCAG | Abdullah Al Noman",
      description: "Check the contrast between text and background against WCAG AA and AAA. See the ratio, a live sample and the closest colors that pass. Free and instant.",
    },
    lead: "Check if people can read your text, and get the closest colors that pass when they can't.",
    quick: [["pipette", "Enter the text and background color"], ["gauge", "See which WCAG levels they pass"], ["wand", "Take a suggested color if they fail"]],
    privacy: NO_ACCOUNT,
    howTo: {
      title: "How to check color contrast",
      intro: "A light grey text can look elegant on your screen and disappear on a phone in the sun. A number tells you before your visitors do.",
      steps: [
        "Enter the color of your text and of the background. Hex, rgb(), hsl() and color names all work.",
        "Read the ratio. It goes from 1 : 1, no difference at all, to 21 : 1, black on white.",
        "Look at the sample to see how the pair feels in a heading, in normal text and on a button.",
        "If a level fails, click one of the closest colors that pass. It keeps the tone and is only as much lighter or darker as needed.",
      ],
    },
    can: [
      "Check normal text, large text, icons and borders",
      "See the result for WCAG AA and AAA at once",
      "Get the closest color that passes, for text and background",
      "Pick a color from anywhere on your screen (Chrome and Edge)",
      "Type hex, rgb(), hsl() or a color name",
      "Swap both colors and copy them as CSS",
    ],
    what: {
      title: "What is color contrast?",
      text: [
        "Contrast is the difference in brightness between two colors. The Web Content Accessibility Guidelines, WCAG for short, describe it as a ratio and say how much text needs so that people with weaker eyesight can read it too.",
        "Level AA asks for 4.5 : 1 for normal text and 3 : 1 for large text. Level AAA asks for 7 : 1 and 4.5 : 1. Icons, form fields and other parts people need to see should reach 3 : 1.",
      ],
    },
    more: {
      title: "WCAG contrast checker for real designs",
      text: [
        "AA is the level most websites aim for, and the one that laws and contracts usually name. Reach it for all text first. AAA is a good goal for long articles, but not every brand color can get there.",
        "Contrast is only one part of accessible color. Never use color as the only sign: an error field also needs an icon or a text, because not everyone can see that it is red.",
      ],
    },
    faq: [
      { q: "What contrast ratio do I need?", a: "At least 4.5 : 1 for normal text and 3 : 1 for large text and icons. That is WCAG level AA." },
      { q: "What counts as large text?", a: "Text from 18 point, which is 24 pixels, or from 14 point in bold, which is about 19 pixels." },
      { q: "My ratio is 4.49. Is that enough?", a: "No. WCAG does not allow rounding up, so the number here is cut and never rounded. Take the suggested color to be safe." },
      { q: "Do logos and disabled buttons have to pass?", a: "WCAG makes an exception for logos, for buttons that are switched off and for pure decoration. Everything people should read or use has to pass." },
      { q: "What about text on a photo or a gradient?", a: "Check the text against the lightest and the darkest spot behind it. A dark layer between the photo and the text is the easiest way to pass everywhere." },
    ],
  },

  "webp-converter": {
    seo: {
      title: "WebP Converter: PNG and JPG to WebP | Abdullah Al Noman",
      description: "Convert PNG, JPG and other images to WebP, or WebP back to JPG and PNG. Many files at once, with quality, lossless and resize options. Nothing is uploaded.",
    },
    lead: "Convert PNG and JPG images to small WebP files, or turn WebP back into JPG and PNG.",
    quick: [["image", "Drop your images"], ["sliders", "Choose the format and the quality"], ["download", "Download them one by one or as a ZIP"]],
    privacy: FILES_STAY,
    howTo: {
      title: "How to convert images to WebP",
      intro: "Images are usually the heaviest part of a page. Converting them takes a few seconds, and you see right away how much every file saves.",
      steps: [
        "Drop your images on the box, select them, or paste one from the clipboard.",
        "Keep WebP, or choose JPG or PNG if you have WebP files that another program cannot open.",
        "Set the quality. 80 is a good start for photos. Turn on Lossless for logos and screenshots.",
        "Limit the width if the images are larger than you show them, then download them.",
      ],
    },
    can: [
      "Convert PNG, JPG, GIF, AVIF, BMP and SVG to WebP",
      "Convert WebP back to JPG or PNG",
      "Convert as many images as you like at once",
      "Choose the quality, or lossless WebP",
      "Make large photos smaller while converting",
      "Keep transparent backgrounds in WebP and PNG",
    ],
    what: {
      title: "What is WebP?",
      text: [
        "WebP is an image format from Google, made for the web. It can do what JPG and PNG do together: small photos, sharp graphics and transparent backgrounds. Google's own comparison puts WebP photos 25 to 34 percent below JPG files of the same quality.",
        "Every current browser shows WebP. Some older desktop programs and a few upload forms still do not, and for those you can convert back to JPG or PNG here.",
      ],
    },
    more: {
      title: "PNG to WebP and JPG to WebP for faster websites",
      text: [
        "Smaller images load faster, above all on mobile data, and loading time is something both visitors and Google notice. The biggest gain often comes from the size in pixels: a photo of 4000 pixels in a space of 800 is mostly wasted.",
        "The new files carry no camera data. The place, the date and the phone model stay behind in your original, which is good to know before you post a photo.",
      ],
    },
    faq: [
      { q: "Which quality should I choose?", a: "80 looks the same as the original for most photos. Try 70 for large backgrounds and 90 for pictures with fine details. The new size shows up after every change." },
      { q: "When is lossless better?", a: "For logos, icons, drawings and screenshots with text. Lossless keeps every pixel, but for photos the files get much larger." },
      { q: "Why did my image get larger?", a: "It was already well compressed, or lossless is on for a photo. Lower the quality, or keep the original for that one." },
      { q: "Do animated GIFs stay animated?", a: "No. Only the first picture of a GIF is converted." },
      { q: "Can I convert photos from an iPhone?", a: "JPG photos always work. HEIC files only open in browsers that can read them, such as Safari. In other browsers, export them as JPG first." },
    ],
  },

  "regex-tester": {
    seo: {
      title: "Regex Tester for JavaScript | Abdullah Al Noman",
      description: "Test JavaScript regular expressions live. See every match and group, try a replacement, use ready examples and a cheat sheet. Free and private, in your browser.",
    },
    lead: "Write a regular expression and see right away what it finds, group by group.",
    quick: [["pattern", "Type a pattern or load an example"], ["text", "Paste the text you want to search"], ["check", "Check the matches, groups and replacement"]],
    privacy: TEXT_STAYS,
    howTo: {
      title: "How to test a regular expression",
      intro: "Every match lights up in your text while you type, so you can build a pattern step by step instead of guessing.",
      steps: [
        "Type your pattern between the two slashes, or start from one of the examples.",
        "Turn flags on or off. Global finds every match, Ignore case treats A and a as the same.",
        "Paste a text that shows what should match, and also what should not.",
        "Check the list on the right. To test a replacement, turn on Replace the matches and copy the new text.",
      ],
    },
    can: [
      "See all matches marked in your text while you type",
      "Read every group, with its number and its name",
      "Turn six flags on and off with one click",
      "Try a replacement with $1, $<name> and $&",
      "Add parts from the cheat sheet with a click",
      "Stop a pattern that would freeze your page",
    ],
    what: {
      title: "What is a regular expression?",
      text: [
        "A regular expression, or regex, is a short description of a text pattern. \\d{4} means four digits, ^ means the start of the text. Editors, forms and programming languages use it to search, to check input and to replace text.",
        "This tester uses the regex engine of your own browser. What works here works the same way in JavaScript and in Node.js.",
      ],
    },
    more: {
      title: "JavaScript regex tester with a safety stop",
      text: [
        "Some patterns look harmless and then take minutes on a long text, for example a repeat inside a repeat like (a+)+. On a live site that can freeze a page or a server. Here the pattern runs apart from the page and is stopped after 1.5 seconds, so you find the problem before your users do.",
        "Other languages differ in details. PHP, Python and Java share most of the syntax, but names of groups and some special signs are written differently, so test there once more before you use a pattern.",
      ],
    },
    faq: [
      { q: "Which regex flavor does it use?", a: "JavaScript (ECMAScript), exactly as your browser runs it. That includes named groups, lookbehind and the u and y flags." },
      { q: "Why do I only see one match?", a: "The g flag is off. Without Global, JavaScript stops at the first match." },
      { q: "Do I have to escape the slash?", a: "In the field, no. In JavaScript code between two slashes, yes: write \\/ there. If you use new RegExp(\"…\"), double every backslash instead." },
      { q: "What do $1 and $& mean in the replacement?", a: "$1 puts in the text of the first group, $<name> the group with that name, and $& the whole match." },
      { q: "What does \"stopped\" mean?", a: "The pattern took longer than 1.5 seconds. It usually has a repeat inside another repeat. Make the inner part more exact, so there is only one way to match the text." },
    ],
  },
};
