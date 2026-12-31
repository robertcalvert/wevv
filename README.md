# Wevv

**A fluent, type-safe HTML builder for TypeScript.**

Wevv lets you build HTML directly in your application code, using ordinary TypeScript to define, compose and control your markup.

No templates. No JSX. No custom syntax. Just TypeScript.

```ts
import { w } from "@flob.io/wevv";

const page = w.html
  .lang("en")
  .append(
    w.head.append(
      w.title.append("Hello, Wevv")
    ),
    w.body
      .class("page")
      .append(
        w.h1.append("Welcome"),
        w.p.append("Weaved, not templated.")
      )
  );

const html = page.render();

// <!DOCTYPE html><html lang="en"><head><title>Hello, Wevv</title></head>...
```

## Why Wevv?

Wevv started with something I was missing.

At work, I use a proprietary scripting language where markup is a first-class part of the language. It lives alongside application logic, can be defined as reusable resources, and can be composed with other resources to build larger pieces of markup.

Rather than writing templates and passing data into them, you build your markup directly in the language you're already using.

I have grown to love this way of working.

When I started using TypeScript for personal projects, I found myself missing it. There are plenty of template engines, JSX-based solutions and HTML builders for JavaScript and TypeScript, but I wanted something that felt closer to how I like to work.

I wanted markup to be code. Not code embedded in markup, or markup embedded in a separate template language, but simply code that builds markup.

So I built Wevv.

## Markup is just TypeScript

Wevv doesn't introduce a new language or component model. It gives you a fluent API for constructing HTML using familiar TypeScript expressions.

### Compose markup

Build elements by chaining attributes and appending children.

```ts
const card = w.div
  .class("card")
  .append(
    w.h2.append("Hello"),
    w.p.append("A simple card.")
  );
```

Elements can be nested as deeply as needed, and `append()` accepts individual children, arrays and nested arrays.

### Reuse markup

Reusable pieces of markup are just ordinary functions.

```ts
const card = (title: string, description: string) =>
  w.div
    .class("card")
    .append(
      w.h2.append(title),
      w.p.append(description)
    );

const page = w.main.append(
  card("First card", "The first description."),
  card("Second card", "The second description.")
);
```

Define them wherever they make sense in your application. Export them, import them and compose them with other pieces of markup.

There is no component system to learn, no lifecycle to manage and no special rules about how reusable markup must be structured.

Your components are just functions.

### Use native TypeScript

Conditionals, loops, functions and expressions work exactly as they normally would.

```ts
const user = {
  name: "Alice",
  isAdmin: true,
  tags: ["admin", "beta"]
};

const profile = w.div.class("profile").append(
  w.h2.append(user.name),

  user.isAdmin &&
    w.span.class("badge").append("Admin"),

  user.tags.map(tag =>
    w.span.class("tag").append(tag)
  )
);
```

No template directives, special conditional helpers or embedded expressions.

Wevv uses the language you're already writing.

Values of `false`, `null` and `undefined` are automatically skipped when used as attributes or children.

### Build real application markup

The same approach works for more substantial pieces of UI.

```ts
interface User {
  name: string;
  email: string;
  isAdmin: boolean;
}

const userCard = (user: User) =>
  w.article
    .class("user-card")
    .append(
      w.h2.append(user.name),
      w.p.append(user.email),

      user.isAdmin &&
        w.span.class("badge").append("Admin")
    );

const userList = (users: User[]) =>
  w.main
    .class("user-list")
    .append(
      w.h1.append("Users"),
      users.map(userCard)
    );

const html = userList(users).render();
```

TypeScript handles the data, the logic and the markup. Wevv brings them together without introducing another abstraction.

You can also build more structured layouts, such as data tables.

```ts
interface User {
    id: number;
    name: string;
    email: string;
    role: "Admin" | "User" | "Editor";
}

const userRow = (user: User) =>
    w.tr.append(
        w.td.append(user.id),
        w.td.append(user.name),
        w.td.append(user.email),
        w.td.append(user.role)
    );

const userTable = w.table
    .class("user-table")
    .append(
        w.thead.append(
            w.tr.append(
                w.th.scope("col").append("ID"),
                w.th.scope("col").append("Name"),
                w.th.scope("col").append("Email"),
                w.th.scope("col").append("Role")
            )
        ),
        w.tbody.append(
            users.map(userRow)
        )
    );

const html = userTable.render()
```

### Keep markup composable

Wevv builders can be passed around, returned from functions and composed with other builders.

```ts
const header = () =>
  w.header.append(
    w.h1.append("My application")
  );

const navigation = () =>
  w.nav.append(
    w.a.href("/").append("Home"),
    w.a.href("/about").append("About")
  );

const page = w.body.append(
  header(),
  navigation(),
  w.main.append("Page content")
);
```

Builders are mutable, and each access to an element on `w` creates a new builder instance.

For reusable markup, functions naturally provide a fresh builder each time they're called. There's no need for a cloning API or special component machinery.

## Built to be extended

Wevv deliberately focuses on building HTML rather than prescribing how you should organise or abstract your markup.

It provides the foundation, leaving you free to build whatever suits your needs on top of it.

Reusable components, design systems, UI libraries or entirely different abstractions can all be built using ordinary TypeScript functions that return Wevv builders.

Because everything uses the same underlying builder, there's no special integration required. Your own abstractions remain fully composable with each other and with standard Wevv elements.

You can use Wevv on its own, build your own abstractions, or use libraries built by others.

Wevv provides the foundation. What you build on top is entirely up to you.

## Type-safe by design

HTML elements, attributes and their values are strongly typed.

Attribute names and valid values are checked by TypeScript, helping catch mistakes before your code runs.

```ts
w.input.type("email");     // Valid
w.input.type("invalid");   // TypeScript error
```

Elements and attributes are available directly through the `w` factory.

For attributes without a dedicated method, use `.attr()`.

```ts
w.button
  .class("menu-toggle")
  .attr("data-action", "toggle-menu")
  .attr("aria-label", "Toggle navigation")
  .append("Menu");
```

This gives you the convenience of a fluent API without sacrificing the type checking you expect from TypeScript.

## HTML without the overhead

Wevv is designed for server-side HTML generation.

Builders produce plain HTML strings through `.render()`.

There is no virtual DOM, no browser dependency, no hydration and no client-side rendering runtime.

```ts
const element = w.div.append("Hello, Wevv");

const html = element.render();

// <div>Hello, Wevv</div>
```

The resulting HTML can be returned directly from a server, cached or passed to another part of your application.

### Escaped by default

Text content and attribute values are automatically HTML-escaped.

```ts
w.p.append("<script>");

// <p>&lt;script&gt;</p>
```

When you deliberately need to inject trusted HTML, use `.raw()`:

```ts
w.raw("<em>bold</em>");
```

Raw HTML is an explicit opt-in. Never pass user-controlled input to `.raw()`.

### Zero dependencies

Wevv has no runtime dependencies.

It's a small, focused library that does one thing: build HTML.

## Installation

```bash
npm install @flob.io/wevv
```

Wevv requires Node.js 20 or later and works with TypeScript projects without additional configuration, plugins or build steps.

## API

### Elements

HTML elements are available directly through the `w` factory, including void elements.

```ts
w.div.render();
// <div></div>

w.br.render();
// <br>

w.img.src("/logo.png").render();
// <img src="/logo.png">
```

Void elements cannot contain children, and Wevv prevents them from being appended to.

Custom elements can be created using `.tag()`.

```ts
w.tag("user-profile")
  .attr("data-user-id", "123")
  .append("Jane Smith");

// <user-profile data-user-id="123">Jane Smith</user-profile>
```

### Attributes

Attributes are chained as methods.

```ts
w.input
  .type("email")
  .name("address")
  .placeholder("you@example.com")
  .required();
```

Boolean attributes can be enabled by calling their method without an argument, or explicitly set using `true` or `false`.

```ts
w.input.required();         // <input required>
w.button.disabled(true);    // <button disabled></button>
w.input.checked(false);     // <input>
```

Passing `false`, `null` or `undefined` omits an attribute.

Empty strings are valid attribute values.

```ts
w.input.value("");
// <input value="">
```

### Classes and styles

Add one or more classes using `.class()`.

```ts
w.div.class("btn", "primary");
```

Inline styles can be set using `.style()`.

```ts
w.div.style("margin: 0 auto; max-width: 600px;");
```

### Children

Use `.append()` to add text and elements as children.

```ts
w.ul.append(
  w.li.append("First"),
  [w.li.append("Second"), w.li.append("Third")]
);
```

Arrays are flattened automatically, including nested arrays.

### Fragments

Group multiple elements without introducing an additional HTML wrapper.

```ts
w.fragment.append(
  w.li.append("First"),
  w.li.append("Second")
);
```

### Rendering

Call `.render()` to produce the HTML string.

```ts
const html = w.main.append(
  w.h1.append("Hello"),
  w.p.append("Welcome to Wevv.")
).render();

// <main><h1>Hello</h1><p>Welcome to Wevv.</p></main>
```

## Express integration

Because Wevv produces plain HTML strings, it integrates naturally with Node.js HTTP frameworks.

```ts
import express from "express";
import { w, ElementChild } from "@flob.io/wevv";

const app = express();

function layout(title: string, body: ElementChild) {
  return w.html.append(
    w.head.append(w.title.append(title)),
    body
  ).render();
}

app.get("/", (req, res) => {
  res.send(
    layout(
      "Home",
      w.body.append(
        w.h1.append("Hello, Wevv")
      )
    )
  );
});

app.listen(3000);
```

No adapters, rendering integrations or additional runtime are required.

The same approach works with other frameworks and any application that can return an HTML string.

## Philosophy

Wevv encourages a different way of thinking about markup.

Rather than separating markup from application logic, it brings the two together. Markup becomes something you define, reuse, compose and manipulate just like any other part of your TypeScript code.

Wevv isn't intended to be a framework that dictates how you build your applications. It's a foundation that gives you the freedom to develop your own approach.

**Wevv is the foundation, not the framework.**

## State of the project

Wevv is a scratch-your-own-itch project, built and maintained in my spare time.

It's provided as-is, with no guarantee of support or ongoing maintenance. While the version is 0.x, the API may change without notice.

Issues and pull requests are welcome, and I'll get to them as time allows. If you need something dependable, forks are warmly encouraged.

## License

[MIT](LICENSE)
