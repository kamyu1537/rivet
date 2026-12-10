# Access modifier rules

## Explicit access modifiers

Write the access modifier even when it equals the language default.

- C#: write one of `public`, `internal`, `protected`, `private`, `protected internal`, or `private protected` on every top-level and nested type (class, struct, record, interface, enum, delegate) and on every member (field, constant, property, indexer, method, constructor, event, operator). Write `internal class Foo`, not `class Foo`. Write `private int _count;`, not `int _count;`. Write `public` on interface members too.
- TypeScript: write one of `public`, `protected`, or `private` on every class member (field, method, constructor, accessor, constructor parameter property).
- The only exceptions are the places where the language allows no access modifier: C# explicit interface implementations (`void IFoo.Bar()`), static constructors, finalizers, enum members, local functions, and namespaces. The rule does not apply to a language with no keyword for private access, such as Rust.
- Apply the rule to declarations you write or modify. Only report missing modifiers in existing code. Fix them in bulk only when the user asks.
- Before you finish, check the declarations you added or modified for a missing access modifier.

## Enforce with lint

- C# .NET SDK projects: put the two lines below in the `[*.cs]` section of `.editorconfig`, and put `<EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>` in `Directory.Build.props`, or in each `.csproj` when that file does not exist. A missing modifier then fails the build.

  ```ini
  dotnet_style_require_accessibility_modifiers = always
  dotnet_diagnostic.IDE0040.severity = error
  ```

- Unity projects: the Unity compiler does not check IDE0040. Put the same `.editorconfig` at the repository root so that the IDE (Rider, Visual Studio) shows an error. The build does not stop a missing modifier, so do the check before finishing yourself.
- TypeScript: put `"@typescript-eslint/explicit-member-accessibility": ["error", { "accessibility": "explicit" }]` in the ESLint configuration.
- Do not bypass this lint with `#pragma warning disable IDE0040`, `// eslint-disable`, a lower severity, or by deleting the rule.
- Do not introduce lint configuration into a repository that has none (adding `.editorconfig`, adopting ESLint) as a side effect of other work. Report that it is missing and let the user decide.
- Turning the rule on makes every existing omission an error at once. Do the lint introduction and the bulk fix of existing code as one piece of work, and finish with the build and tests passing.

## Do not open production API for tests

Do not change the accessibility or signature of production code to make testing easier.

- Do not promote a member to `virtual`, `internal`, or `public` for a test.
- Do not add `InternalsVisibleTo` for a test.
- Do not add a test-only parameter to an existing method.
- If an extension point is truly needed, solve it inside a class created in this piece of work.
- If the work is impossible under this constraint, first check whether a public call path can verify the same behavior. If the verification scope must still shrink, tell the user which check is lost and why, and let the user decide.
