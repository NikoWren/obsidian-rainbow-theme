# Code Blocks

## Inline Code

`const`, `let`, `function`, `return`, `async/await`, `--background-primary`, `<div class="test">`.

## JavaScript

```js
function greet(name) {
  const list = ['Hello', name].filter(Boolean);
  return list.join(', ');
}

console.log(greet('Rainbow'));
```

## TypeScript

```ts
interface User {
  id: number;
  name: string;
  tags: string[];
}

const user: User = { id: 1, name: 'Alice', tags: ['admin'] };
```

## JSX / TSX

```jsx
export function Button({ label, onClick }) {
  return (
    <button className="btn" onClick={onClick}>
      {label}
    </button>
  );
}
```

## Python

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

    def norm(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

print(Point(3, 4).norm())
```

## C++

```cpp
#include <iostream>
#include <vector>

int main() {
  std::vector<int> v{1, 2, 3};
  int sum = 0;
  for (int x : v) sum += x;
  std::cout << sum << std::endl;
}
```

## C

```c
#include <stdio.h>

int main(void) {
  for (int i = 0; i < 3; ++i) {
    printf("i = %d\n", i);
  }
  return 0;
}
```

## C#

```csharp
using System;

class Program {
  static void Main() {
    var names = new[] { "A", "B", "C" };
    Console.WriteLine(string.Join(", ", names));
  }
}
```

## Java

```java
public class Main {
  public static void main(String[] args) {
    for (int i = 0; i < 3; i++) {
      System.out.println("i = " + i);
    }
  }
}
```

## Go

```go
package main

import "fmt"

func main() {
  for i := 0; i < 3; i++ {
    fmt.Println("i =", i)
  }
}
```

## Rust

```rust
fn main() {
    let values = vec![1, 2, 3];
    let total: i32 = values.iter().sum();
    println!("total = {total}");
}
```

## Ruby

```ruby
class Greeter
  def initialize(name)
    @name = name
  end

  def hello
    "Hello, #{@name}"
  end
end

puts Greeter.new("Rainbow").hello
```

## PHP

```php
<?php
function greet(string $name): string {
    return "Hello, {$name}";
}

echo greet("Rainbow");
```

## Swift

```swift
struct Point {
    var x: Double
    var y: Double

    var norm: Double {
        (x * x + y * y).squareRoot()
    }
}

print(Point(x: 3, y: 4).norm)
```

## Kotlin

```kotlin
data class Point(val x: Double, val y: Double) {
    val norm: Double get() = kotlin.math.hypot(x, y)
}

fun main() {
    println(Point(3.0, 4.0).norm)
}
```

## Dart

```dart
void main() {
  final values = [1, 2, 3];
  final total = values.reduce((a, b) => a + b);
  print('total = $total');
}
```

## R

```r
values <- c(1, 2, 3, 4)
mean_value <- mean(values)
print(mean_value)
```

## MATLAB

```matlab
A = [1 2; 3 4];
b = [5; 6];
x = A \ b;
disp(x)
```

## Lua

```lua
local function greet(name)
  return "Hello, " .. name
end

print(greet("Rainbow"))
```

## Shell / Bash

```bash
#!/usr/bin/env bash
set -euo pipefail

for file in *.md; do
  echo "processing: $file"
done
```

## PowerShell

```powershell
$names = @('A', 'B', 'C')
$names | ForEach-Object { Write-Host "Hello, $_" }
```

## SQL

```sql
SELECT id, name, created_at
FROM users
WHERE created_at >= '2026-01-01'
ORDER BY created_at DESC
LIMIT 10;
```

## HTML

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Example</title>
  </head>
  <body>
    <h1>Hello</h1>
    <p class="note">This is a paragraph of HTML.</p>
  </body>
</html>
```

## CSS

```css
.card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 14px;
  background: linear-gradient(90deg, #4cc9f0, #b388ff);
}
```

## SCSS

```scss
$accent: #4cc9f0;

.card {
  color: $accent;
  &:hover {
    color: lighten($accent, 10%);
  }
}
```

## Less

```less
@accent: #4cc9f0;

.card {
  color: @accent;
  &:hover {
    color: lighten(@accent, 10%);
  }
}
```

## JSON / JSONC

```json
{
  "name": "rainbow-theme",
  "version": "1.0.0",
  "keywords": ["obsidian", "theme"],
  "enabled": true,
  "count": 3
}
```

```jsonc
{
  // comment
  "theme": "Rainbow Theme",
  "ui-fade": "60%",
}
```

## YAML

```yaml
name: rainbow
version: 1.0.0
enabled: true
tags:
  - obsidian
  - theme
nested:
  key: value
  list: [a, b, c]
```

## TOML

```toml
[package]
name = "rainbow"
version = "1.0.0"

[dependencies]
obsidian = "1.15"
```

## INI

```ini
[theme]
name = Rainbow
mode = dark

[colors]
accent = #4cc9f0
```

## XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<note>
  <title>Example</title>
  <body>Content</body>
</note>
```

## Dockerfile

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
```

## Diff

```diff
- const oldValue = 1;
+ const newValue = 2;
  const unchanged = 3;
```

## Makefile

```makefile
build:
	npm run build

test:
	npm test
```

## LaTeX

```latex
\documentclass{article}
\usepackage{amsmath}

\begin{document}
\[
  \int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}
\]
\end{document}
```

## Plain Text

```text
Plain text code block without syntax highlighting.
Second line: 0123456789
Third line: special characters !@#$%^&*()_+-=[]{}|;:'",.<>/?
```

## No Language Tag

```
A code block without a language tag.
It should use the default monospace font and surface color.
```

## Haskell

```haskell
module Main where

main :: IO ()
main = mapM_ print [1 .. 3]
```

## Scala

```scala
object Main extends App {
  val values = List(1, 2, 3)
  println(values.sum)
}
```

## Clojure

```clojure
(defn greet [name]
  (str "Hello, " name))

(println (greet "Rainbow"))
```

## Elixir

```elixir
defmodule Greeter do
  def hello(name), do: "Hello, #{name}"
end

IO.puts(Greeter.hello("Rainbow"))
```

## Erlang

```erlang
-module(hello).
-export([hello/1]).

hello(Name) -> io:format("Hello, ~s~n", [Name]).
```

## Perl

```perl
use strict;
use warnings;

my @values = (1, 2, 3);
my $sum = 0;
$sum += $_ for @values;
print "$sum\n";
```

## GraphQL

```graphql
query User($id: ID!) {
  user(id: $id) {
    id
    name
    posts(first: 10) {
      title
    }
  }
}
```

## Protocol Buffers

```proto
syntax = "proto3";

message User {
  string id = 1;
  string name = 2;
  repeated string tags = 3;
}
```

## Nginx

```nginx
server {
  listen 80;
  server_name example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
  }
}
```

## Vim script

```vim
set number
set relativenumber
nnoremap <leader>w :w<CR>
```

## Objective-C

```objc
#import <Foundation/Foundation.h>

int main() {
  @autoreleasepool {
    NSLog(@"Hello, Rainbow");
  }
  return 0;
}
```

## Solidity

```solidity
pragma solidity ^0.8.0;

contract Counter {
    uint256 public count;

    function increment() public {
        count += 1;
    }
}
```

## Assembly

```asm
section .text
global _start

_start:
    mov eax, 1
    mov ebx, 0
    int 0x80
```

## Long Line

```js
const veryLongLine = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
```

## Code Blocks in Other Structures

- Code in a list:

  ```js
  console.log('inside a list');
  ```

> Code in a quote:
>
> ```python
> print('inside a quote')
> ```

> [!note] Code in a callout
> ```ts
> const answer: number = 42;
> ```

Back to [[Index]].
