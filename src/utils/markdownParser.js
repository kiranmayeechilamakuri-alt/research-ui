export function parseMarkdownSections123(markdown) {

    if (!markdown) return [];

    // ----------------------------------------
    // Case 1
    // Markdown already contains ## headings
    // ----------------------------------------

    if (markdown.includes("\n## ")) {

        return markdown
            .split(/\n(?=## )/)
            .filter(Boolean);

    }

    // ----------------------------------------
    // Case 2
    // Markdown contains ### headings
    // ----------------------------------------

    if (markdown.includes("\n### ")) {

        return markdown
            .split(/\n(?=### )/)
            .filter(Boolean);

    }

    // ----------------------------------------
    // Case 3
    // Numbered list
    // 1.
    // 2.
    // 3.
    // ----------------------------------------

    const matches = markdown.match(/(?:^|\n)\d+\.\s.*?(?=(?:\n\d+\.\s)|$)/gs);

    if (matches && matches.length > 0) {

        return matches;

    }

    // ----------------------------------------
    // Case 4
    // Bullet list
    // ----------------------------------------

    const bullets = markdown.match(/(?:^|\n)-\s.*?(?=(?:\n-\s)|$)/gs);

    if (bullets && bullets.length > 0) {

        return bullets;

    }

    // ----------------------------------------
    // Fallback
    // ----------------------------------------

    return [markdown];

}

export function parseMarkdownSections(markdown) {

    if (!markdown) return [];

    const sections = [];

    // Split by ALL markdown headings (#, ##, ###)
    const headingBlocks = markdown
        .split(/(?=^#{1,3}\s)/gm)
        .filter(block => block.trim());

    headingBlocks.forEach(block => {

        const lines = block.trim().split("\n");

        // Heading text
        const heading = lines[0]
            .replace(/^#{1,3}\s*/, "")
            .trim();

        const body = lines.slice(1).join("\n").trim();

        // ------------------------------------------------
        // Look for numbered items
        // ------------------------------------------------

        const items = [];

        let current = [];

        body.split("\n").forEach(line => {

            if (/^\d+\.\s/.test(line)) {

                if (current.length) {
                    items.push(current.join("\n"));
                }

                current = [line];

            } else {

                current.push(line);

            }

        });

        if (current.length) {
            items.push(current.join("\n"));
        }

        // ----------------------------------------------
        // If numbered list exists -> each becomes a card
        // ----------------------------------------------

        if (items && items.length > 0) {

            items.forEach(item => {

                const itemLines = item.trim().split("\n");

                const first = itemLines[0];

                // 1. **Title**: Description

                const match = first.match(
                    /^\d+\.\s*\*\*(.*?)\*\*:?[\s]*(.*)$/
                );

                let title = "";
                let description = "";

                if (match) {

                    title = match[1].trim();

                    description = match[2].trim();

                }

                else {

                    const m = first.match(
                        /^\d+\.\s*(.*)$/
                    );

                    title = m ? m[1] : first;

                }

                let content = "";

                if (description)

                    content += description + "\n\n";

                if (itemLines.length > 1)

                    content += itemLines
                        .slice(1)
                        .join("\n");

                sections.push({

                    heading,

                    title,

                    content

                });

            });

        }

        // ---------------------------------------------
        // Normal heading section
        // ---------------------------------------------

        else {

            sections.push({

                heading,

                title: heading,

                content: body

            });

        }

    });

    return sections;

}