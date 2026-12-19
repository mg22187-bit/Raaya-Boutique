# Raaya Boutique — e-commerce website (group project)

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser (or use the VS Code "Live Server" extension).

## Who owns what
| Person | Branch name | Files they edit |
|---|---|---|
| A | `feature/home-layout` | `index.html`, `about.html`, `css/base.css`, `css/home.css`, `js/main.js` |
| B | `feature/shop` | `shop.html`, `product.html`, `css/shop.css`, `js/shop.js`, `js/data.js`, new `js/product.js` |
| C | `feature/cart-checkout` | `cart.html`, `checkout.html`, `css/cart.css`, `js/cart.js`, new `js/cartpage.js`, new `js/checkout.js` |

Only edit your own files. Need a change in someone else's file? Ask them (or message the group).

## Shared rules
- Every page has `<div id="site-header"></div>` and `<div id="site-footer"></div>`. `js/main.js` fills them in.
- Script order on every page: `data.js`, `cart.js`, `main.js`, then the page's own script.
- Product format (in `data.js`): `{ id, name, category, price (number), tag, image, description }`.
- Cart functions (in `cart.js`): `Cart.add / setQty / remove / clear / getItems / count / total`. Don't rename them without telling everyone.
- Use the colours and fonts from `css/base.css` (`var(--brown)`, `var(--rose)` ...) so all pages match.

## Git workflow
1. `git clone <repo-url>`
2. `git checkout -b feature/your-branch`
3. Work, then `git add .`, `git commit -m "what you did"`, `git push -u origin feature/your-branch`
4. On GitHub open a Pull Request into `main`. A teammate checks it, then merge.
5. Before starting new work: `git checkout main`, `git pull`.
