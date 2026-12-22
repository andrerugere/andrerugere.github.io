---
name: "André Rugere"
description: "English-language data engineering portfolio with a public agent view."
colors:
  bg: "#fcfcff"
  cover: "#e9eeff"
  ink: "#13214d"
  text: "#303c60"
  muted: "#556181"
  line: "#d6dcef"
  rule: "#c3cdeb"
  accent: "#304dce"
  button: "#2946c7"
  onbutton: "#fff"
  plate: "#e0e9ff"
  light: "#f9fcff"
  shade: "#adbffd"
  bright: "#ee6137"
  dot: "#aebfec"
  dark-bg: "#101424"
  dark-cover: "#171f3c"
  dark-ink: "#f0f3ff"
  dark-text: "#ced6f3"
  dark-muted: "#a8b5db"
  dark-line: "#303b5c"
  dark-rule: "#374775"
  dark-accent: "#a6baff"
  dark-button: "#afc1ff"
  dark-onbutton: "#101734"
  dark-plate: "#273665"
  dark-light: "#3b508f"
  dark-shade: "#112049"
  dark-bright: "#ffa077"
  dark-dot: "#485e99"
typography:
  display:
    fontFamily: "Jersey, monospace"
    fontSize: "clamp(70px, 7.6vw, 96px)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Jersey, monospace"
    fontSize: "clamp(40px, 4vw, 52px)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.008em"
  title:
    fontFamily: "JetBrains, monospace"
    fontSize: "clamp(20px, 1.7vw, 24px)"
    fontWeight: 650
    lineHeight: 1.38
    letterSpacing: "-0.036em"
  body:
    fontFamily: "JetBrains, monospace"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.78
    letterSpacing: "-0.028em"
  label:
    fontFamily: "JetBrains, monospace"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.78
  navigation:
    fontFamily: "JetBrains, monospace"
    fontSize: "14px"
    fontWeight: 530
    lineHeight: 1.78
  company:
    fontFamily: "JetBrains, monospace"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "-0.04em"
  project:
    fontFamily: "JetBrains, monospace"
    fontSize: "14px"
    fontWeight: 520
    lineHeight: 1.55
rounded:
  control: "4px"
  focus: "2px"
spacing:
  gutter: "clamp(24px, 8vw, 108px)"
  links: "26px"
  section: "78px"
  section-mobile: "55px"
components:
  navigation:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.ink}"
    typography: "{typography.navigation}"
    height: "74px"
  button-cv:
    backgroundColor: "{colors.button}"
    textColor: "{colors.onbutton}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  button-cv-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  job:
    textColor: "{colors.ink}"
    typography: "{typography.company}"
    padding: "23px 0"
  project:
    textColor: "{colors.ink}"
    typography: "{typography.project}"
    padding: "8px"
  project-open:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.accent}"
    padding: "6px 24px"
  button-theme:
    width: "40px"
    height: "44px"
    textColor: "{colors.ink}"
  button-otter:
    width: "clamp(70px, max(7vw, 50vw - 580px), 140px)"
---
# Design System — André Rugere

## Identity

Keep the reading order simple. A periwinkle cover, a cobalt diagram and a pixel monogram introduce André. Jersey 10 sets his name and section titles. JetBrains Mono sets body text, controls and technical details. Use navy text on white for reading and pale ink on blue-black at night.

## Layout

Center content at up to 1096 px. Use two columns on the cover and place the employer directory directly below. At 990 px the otter moves into a reserved corner of the sticky header. At 760 px navigation moves to a second row, project files follow the role description and technology lists stack. At 500 px the cover drops the diagram.

## Portfolio

Keep all public copy in English. The header links to Experience, Skills and Contact. Use the pixel robot beside “Are you an AI agent?” to open the agent view. Keep the light and dark theme controls available in both views. The theme preference persists locally.

Each closed company folder shows dates, role, a two-line summary and project count. Each open folder displays responsibilities and a directory of projects. Only one project per company is shown at a time. Escape closes the file and returns focus to its trigger. Copyable project links are available on HTTP hosts.

Keep the brown otter in the lower right margin on desktop. Use round glasses, an indigo work cap with a pipe badge, blue overalls, a copper elbow and a silver open-ended wrench. The tools follow the paws through 16 held poses, with a separate tail motion. Keep the spin on click or tap.

Show a short English plumbing or data joke in a pixel speech bubble. Change only the text every five seconds, keeping the bubble visible and its dimensions stable. Keep the bubble clear of controls, hide it during spins and let readers dismiss it until the next spin. Reserve space beside the otter on tablets and below it on phones. With reduced motion, show a static joke and raise a paw on click.

## Agent view

Use the same fonts and colors as the portfolio. Replace navigation with a return link. Keep the filename, file size, copy and download actions together with the selected format. Wrap long values and give the text pane a keyboard focus target. Preserve the original file contents when applying syntax colors. Hide the decorative mascot and diagram in this view.

Keep the Markdown and JSON exports available as ordinary links from the main page. Each must contain only information already public on the portfolio. Keep all dates and project IDs synchronized with the employer directory.


The public route `/agent/` includes the complete Markdown profile in its HTML. Keep the standalone preview and the original fragment links working. Generate the JSON-LD, Markdown, JSON, llms.txt, robots.txt and sitemap.xml from the same build. Keep the jokes out of the public profile data.
