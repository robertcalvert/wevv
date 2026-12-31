// Copyright (c) Robert Calvert. MIT License.
// See LICENSE file in the project root for full license information.

import { StandardElementBuilder, VoidElementBuilder } from "../builders/element.js";

import { FragmentBuilder } from "../builders/structural.js";
import { RawBuilder } from "../builders/raw.js";

import { TAG_NAME } from "../core/node.js";

import { HtmlBuilder, MetaBuilder, BodyBuilder } from "../builders/document.js";
import { AnchorBuilder, LinkBuilder } from "../builders/links.js";
import { ListItemBuilder, OrderedListBuilder } from "../builders/lists.js";
import { InputBuilder } from "../builders/inputs.js";
import { FormBuilder } from "../builders/form.js";
import { ImageBuilder, SvgBuilder } from "../builders/media.js";
import { ScriptBuilder } from "../builders/scripts.js";
import { TableDataBuilder, TableHeaderBuilder } from "../builders/tables.js";
import { ButtonBuilder } from "../builders/buttons.js";

// Fluent HTML builder factory
export const w = {
    // Document
    get html() { return new HtmlBuilder(); },
    get head() { return new StandardElementBuilder("head"); },
    get meta() { return new MetaBuilder; },
    get title() { return new StandardElementBuilder("title"); },
    get style() { return new StandardElementBuilder("style"); },
    get link() { return new LinkBuilder(); },
    get body() { return new BodyBuilder(); },

    // Structural
    get fragment() { return new FragmentBuilder(); },
    get div() { return new StandardElementBuilder("div"); },
    get main() { return new StandardElementBuilder("main"); },
    get section() { return new StandardElementBuilder("section"); },
    get header() { return new StandardElementBuilder("header"); },
    get footer() { return new StandardElementBuilder("footer"); },
    get aside() { return new StandardElementBuilder("aside"); },
    get article() { return new StandardElementBuilder("article"); },
    get nav() { return new StandardElementBuilder("nav"); },
    get address() { return new StandardElementBuilder("address"); },

    // Text
    get a() { return new AnchorBuilder(); },
    get p() { return new StandardElementBuilder("p"); },
    get i() { return new StandardElementBuilder("i"); },
    get span() { return new StandardElementBuilder("span"); },
    get strong() { return new StandardElementBuilder("strong"); },
    get em() { return new StandardElementBuilder("em"); },
    get pre() { return new StandardElementBuilder("pre"); },
    get code() { return new StandardElementBuilder("code"); },

    // Headings
    get h1() { return new StandardElementBuilder("h1"); },
    get h2() { return new StandardElementBuilder("h2"); },
    get h3() { return new StandardElementBuilder("h3"); },
    get h4() { return new StandardElementBuilder("h4"); },
    get h5() { return new StandardElementBuilder("h5"); },
    get h6() { return new StandardElementBuilder("h6"); },

    // Lists
    get ol() { return new OrderedListBuilder(); },
    get ul() { return new StandardElementBuilder("ul"); },
    get li() { return new ListItemBuilder(); },

    // Tables
    get table() { return new StandardElementBuilder("table"); },
    get thead() { return new StandardElementBuilder("thead"); },
    get tbody() { return new StandardElementBuilder("tbody"); },
    get tfoot() { return new StandardElementBuilder("tfoot"); },
    get tr() { return new StandardElementBuilder("tr"); },
    get th() { return new TableHeaderBuilder; },
    get td() { return new TableDataBuilder; },

    // Separators
    get br() { return new VoidElementBuilder("br"); },
    get hr() { return new VoidElementBuilder("hr"); },

    // Forms
    get form() { return new FormBuilder(); },

    // Inputs
    get input() { return new InputBuilder(); },

    // Buttons
    get button() { return new ButtonBuilder(); },

    // Media
    get img() { return new ImageBuilder(); },
    get svg() { return new SvgBuilder(); },

    // Scripts
    get script() { return new ScriptBuilder(); },

    // Custom elements
    tag: (name: string) => {
        if (!TAG_NAME.test(name)) {
            throw new Error(`Invalid HTML tag name: ${name}`);
        }

        return new StandardElementBuilder(name.toLowerCase());
    },

    // Trusted raw HTML
    raw: (html: string) => new RawBuilder(html)
};
