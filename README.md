# Shasta CMS · One product, four ways to find it

[فارسی](README.fa.md) · [Mobile screenshot](screens/mobile.png) · [Download demo](https://github.com/masoud1369-commits/shasta-cms/archive/HEAD.zip) · [Portfolio](https://github.com/masoud1369-commits/project-portfolio)

A customer knows the province. A buyer knows the manufacturer. An editor should only enter the product once.

![Demo: a filtered product list beside an editable product card](screens/desktop.png)

*The screenshot shows this independent Persian demo with fictional data. The original application and its records are private.*

## What I built

I built a **PHP content layer on WordPress**. Products have revisions and featured images. Four hierarchical taxonomies connect each entry to its company, holding, product group and province. A shared company profile keeps a name change from turning into dozens of product edits.

I separated the data model from the Elementor widgets and shortcode. Editors can change the directory layout without duplicating records. The broader CMS includes an interactive province map and editable organization chart.

### Project architecture

```mermaid
flowchart LR
    Editor[Content editor] --> Product[WordPress product]
    Product --> Terms[Company / holding / group / province]
    Terms --> Renderer[PHP catalog]
    Renderer --> Directory[Company pages]
    Renderer --> Widgets[Elementor widgets and shortcode]
```

## Try the example

Extract the ZIP and open [index.html](index.html) in a browser. The demo runs offline and resets on reload. Select Gilan (گیلان), edit a product, then switch its manufacturer to سازه‌آرا. Save to see the selected filter follow the product to Yazd.

**PHP 8.2+** · Run `php demo.php`. In [Catalog.php](Catalog.php), a company rename changes both product cards without rewriting either product. The small example derives holding and province from the company; the CMS models them as separate taxonomies.

[Browser logic](app.js) · [Styles](style.css) · [Masoud Moeini](https://github.com/masoud1369-commits)
