# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 223 files · ~66,791 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .example 1, .toml 1)

## Summary
- 1336 nodes · 4420 edges · 65 communities (50 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1928bd36`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- steps
- App.tsx
- MonthlyBatchStats.tsx
- scripts
- CRUD_ingredient.ts
- dependencies
- server/package.json
- controllers/pagination.ts
- api_beer_product.ts
- devDependencies
- CRUD_API_BeerProduct.tsx
- client/package.json
- dependencies
- CRUD_recipe.ts
- compilerOptions
- api_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- tfidfService.ts
- components.json
- CRUD_API_Product.tsx
- Quy trình phát triển — Brewing Manager
- send_email.ts
- compilerOptions
- express
- BeerProductStatusDB
- db.mjs
- CRUD_API_User.tsx
- with_server.py
- handleImportIngredientAPI
- 20250807075645_init/migration.sql
- @radix-ui/react-label
- Web Application Testing
- compilerOptions
- vite.config.ts
- api.ts
- cn
- client/tsconfig.json
- scripts
- scripts
- sonner.tsx
- Props
- React + TypeScript + Vite
- Props
- Props
- AddNewRecipeModal.tsx
- Brewing Manager — hướng dẫn cho Claude
- .claude/CLAUDE.md
- Frontend Design
- prisma.ts
- vercel.json
- CRUD_API_Supplier.tsx
- app.ts
- handleCreateBatchAPI
- e2e/helpers.ts
- sendError
- BeerProductStatusUI
- statistic_ingredient_controller.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 116 edges
2. `Button()` - 87 edges
3. `Separator()` - 80 edges
4. `react` - 72 edges
5. `DialogContent()` - 62 edges
6. `DialogHeader()` - 60 edges
7. `DialogFooter()` - 60 edges
8. `DialogTitle()` - 60 edges
9. `Dialog()` - 59 edges
10. `Input()` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`)` --references--> `formatVNDateTime()`  [INFERRED]
  docs/UPGRADE_PLAN.md → server/lib/format.ts
- `Quy trình bắt buộc` --references--> `sendError()`  [INFERRED]
  CLAUDE.md → server/lib/http.ts
- `Client (`client/`) — React 19 + Vite + Tailwind + shadcn/ui` --references--> `formatDateTime()`  [INFERRED]
  docs/WORKFLOW.md → client/src/lib/format.ts
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢 ✅ Đã làm 4.1–4.5 (nhánh `feature/ux-upgrade`), 4.6 chờ chọn hướng` --references--> `TemperatureLog`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/services/temperature_API.tsx
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢 ✅ Đã làm 4.1–4.5 (nhánh `feature/ux-upgrade`), 4.6 chờ chọn hướng` --references--> `useList()`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/hooks/useList.ts

## Import Cycles
- None detected.

## Communities (65 total, 15 thin omitted)

### Community 0 - "Button"
Cohesion: 0.08
Nodes (108): checkUser(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+100 more)

### Community 1 - "steps"
Cohesion: 0.05
Nodes (47): name, runs-on, steps, concurrency, cancel-in-progress, group, env, name (+39 more)

### Community 2 - "App.tsx"
Cohesion: 0.14
Nodes (21): react-router-dom@^7.6.3, ActivityLogManager, App(), BatchManager, BeerProductManager, DashboardBatchManager, DashBoardManager, IngredientManager (+13 more)

### Community 3 - "MonthlyBatchStats.tsx"
Cohesion: 0.07
Nodes (69): Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader(), CardTitle(), ChartConfig (+61 more)

### Community 4 - "scripts"
Cohesion: 0.11
Nodes (18): description, name, private, scripts, build, check, db:reset, db:setup (+10 more)

### Community 5 - "CRUD_ingredient.ts"
Cohesion: 0.12
Nodes (32): handleCreateBatch(), handleCreateIngredient(), handleCreateNewCost(), handleDeleteIngredientById(), handleGetAllIngredientById(), handleGetAllIngredients(), handleUpdateIngredientById(), handleImportIngredientById() (+24 more)

### Community 6 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, axios@^1.10.0, jwt-decode@^4.0.0, lucide-react@^0.525.0, mammoth@^1.9.1, @radix-ui/react-alert-dialog@^1.1.14, @radix-ui/react-collapsible@^1.1.11, @radix-ui/react-dialog@^1.1.14 (+24 more)

### Community 7 - "server/package.json"
Cohesion: 0.08
Nodes (33): nodemon, prisma, supertest, ts-node, @types/cors, @types/express, @types/jsonwebtoken, @types/nodemailer (+25 more)

### Community 8 - "controllers/pagination.ts"
Cohesion: 0.24
Nodes (11): date-fns-tz, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationBatch(), handlePaginationRecipe(), router, getActivityLogById() (+3 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.25
Nodes (12): handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), createNewBeerProduct(), deleteBeerProductById() (+4 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (26): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, @playwright/test@^1.66.1, tw-animate-css@^1.3.5 (+18 more)

### Community 11 - "CRUD_API_BeerProduct.tsx"
Cohesion: 0.22
Nodes (8): clearForm(), handleCreateBeerProductAPI(), handleDeleteBeerProductById(), handleUpdateBeerProductByIdAPI(), BeerProductStatusMapToDB, createNewBeerProductAPI(), deleteBeerProductByIdAPI(), updateBeerProductByIdAPI()

### Community 12 - "client/package.json"
Cohesion: 0.09
Nodes (22): class-variance-authority@^0.7.1, clsx@^2.1.1, marked@^16.1.1, @radix-ui/react-avatar@^1.1.10, @radix-ui/react-popover@^1.1.14, @radix-ui/react-tooltip@^1.2.7, react-day-picker@^9.8.0, tailwind-merge@^3.3.1 (+14 more)

### Community 13 - "dependencies"
Cohesion: 0.18
Nodes (11): cors, date-fns, vietnamese-stopwords, dependencies, bcryptjs@^3.0.2, cors@^2.8.5, date-fns@^4.1.0, date-fns-tz@^3.2.0 (+3 more)

### Community 14 - "CRUD_recipe.ts"
Cohesion: 0.19
Nodes (18): handleCreateRecipe(), handleDeleteRecipeById(), handleGetAllRecipes(), handleGetRecipeById(), handleUpdateRecipeById(), handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes() (+10 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "api_batch.ts"
Cohesion: 0.13
Nodes (30): handleCancelBacthById(), handleDeleteBacthById(), handleGetAllBatches(), handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateBatchById(), handleUpdateFeedbackBatchStep() (+22 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.13
Nodes (21): zod, handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), batchSchema, beerProductSchema (+13 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), createNewSupplier(), deleteSupplierById(), getAllSuppliers() (+2 more)

### Community 19 - "tfidfService.ts"
Cohesion: 0.25
Nodes (13): makeSearchHandler(), computeTfIdf(), tokenizeDocument(), docText(), Document, matchesQuery(), normalize(), removeDiacritics() (+5 more)

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "CRUD_API_Product.tsx"
Cohesion: 0.18
Nodes (10): handleGetAllProductsAPI(), clearForm(), handleCreateNewProductAPI(), handleDeleteBeerProductById(), handleUpdateProductByIdAPI(), handleGetAllProductsAPI(), createNewProductAPI(), deleteProductByIdAPI() (+2 more)

### Community 22 - "Quy trình phát triển — Brewing Manager"
Cohesion: 0.12
Nodes (15): Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`), Giai đoạn 3 — Kiểm thử tự động 🟠 ✅ Đã làm (nhánh `test/automated-tests`), Kế hoạch dọn dẹp và nâng cấp, Thứ tự đề xuất, 1. Cài đặt lần đầu, 2. Chạy hằng ngày, 3. Quy trình cho một tác vụ, 5. Kiểm thử tự động (+7 more)

### Community 23 - "send_email.ts"
Cohesion: 0.36
Nodes (5): nodemailer, handleSendAlertEmail(), nodemailer@^7.0.5, router, sendAlertEmail()

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "express"
Cohesion: 0.11
Nodes (26): 4. Cấu trúc và quy ước code, Server (`server/`) — Express 5 + Prisma + PostgreSQL, express, jsonwebtoken, handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers(), handleGetUserById() (+18 more)

### Community 26 - "BeerProductStatusDB"
Cohesion: 0.33
Nodes (6): BeerProductStatusDB, available, expired, exported, faulty, reserved

### Community 27 - "db.mjs"
Cohesion: 0.15
Nodes (8): dotenv, embedded-postgres, dotenv@^17.2.0, embedded-postgres@17.12.0-beta.19, dataDir, pg, port, serverDir

### Community 28 - "CRUD_API_User.tsx"
Cohesion: 0.18
Nodes (10): clearForm(), handleCreateNewUserAPI(), handleUpdateUserById(), handleDeteleUserById(), createNewUserAPI(), deleteUserByIdAPI(), Role, ADMIN (+2 more)

### Community 30 - "handleImportIngredientAPI"
Cohesion: 0.67
Nodes (3): handleImportIngredientAPI(), resetForm(), importIngredientAPI()

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.09
Nodes (37): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+29 more)

### Community 33 - "Web Application Testing"
Cohesion: 0.25
Nodes (7): Best Practices, Common Pitfall, Decision Tree: Choosing Your Approach, Example: Using with_server.py, Reconnaissance-Then-Action Pattern, Reference Files, Web Application Testing

### Community 34 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, esModuleInterop, module, outDir, rootDir, strict, target, include

### Community 35 - "vite.config.ts"
Cohesion: 0.25
Nodes (6): @tailwindcss/vite@^4.1.11, vite@^6.3.5, @vitejs/plugin-react@^4.6.0, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 36 - "api.ts"
Cohesion: 0.17
Nodes (9): api, Props, handleCreateTypeAPI(), handleDeleteTypeAPI(), ActivityLog, ImportIngredient, createTypeAPI(), deleteTypeAPI() (+1 more)

### Community 37 - "cn"
Cohesion: 0.05
Nodes (75): AppSidebar(), NavUser(), handleGetUserByIdAPI(), SidebarItem(), SidebarItemProps, Avatar(), AvatarFallback(), AvatarImage() (+67 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, e2e, lint, preview, typecheck

### Community 41 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, db:generate, db:migrate, db:migrate:dev, db:reset, db:seed, db:setup (+7 more)

### Community 47 - "AddNewRecipeModal.tsx"
Cohesion: 0.05
Nodes (102): pageItems(), PaginationBar(), Props, BatchIngredient, BatchStep, FullBatch, Props, TableStatus() (+94 more)

### Community 48 - "Brewing Manager — hướng dẫn cho Claude"
Cohesion: 0.40
Nodes (4): Brewing Manager — hướng dẫn cho Claude, graphify, Local tooling (this repo), Quy trình bắt buộc

### Community 50 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 51 - "prisma.ts"
Cohesion: 0.17
Nodes (14): bcryptjs, @prisma/client, vitest, prisma, PaginationOptions, api(), createUser(), loginAs() (+6 more)

### Community 58 - "CRUD_API_Supplier.tsx"
Cohesion: 0.18
Nodes (10): handleGetAllSuppliersAPI(), handleGetAllSuppliersAPI(), clearForm(), handleCreateSupplierAPI(), handleDeleteSupplierAPI(), handleUpdateSupplierAPI(), createNewSupplierAPI(), deleteSupplierByIdAPI() (+2 more)

### Community 59 - "app.ts"
Cohesion: 0.12
Nodes (17): Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`), app, PUBLIC_ROUTES, searchBatch, searchIngredient, searchRecipe, verifyToken(), router (+9 more)

### Community 60 - "handleCreateBatchAPI"
Cohesion: 0.40
Nodes (5): renderNewBatchEmail(), clearForm(), handleCreateBatchAPI(), createBatchAPI(), sendAlertEmailAPI()

### Community 62 - "e2e/helpers.ts"
Cohesion: 0.30
Nodes (6): login(), PASSWORD, USERNAME, watchErrors(), PAGES, @playwright/test

### Community 63 - "sendError"
Cohesion: 0.29
Nodes (13): getLastestTempFromESP32(), getTempFromESP32(), handleGetAllTemps(), handlePostTempFromESP32(), parseBatchId(), parseTemperature(), save(), sendError() (+5 more)

### Community 65 - "BeerProductStatusUI"
Cohesion: 0.33
Nodes (6): BeerProductStatusUI, available, expired, exported, faulty, reserved

### Community 66 - "statistic_ingredient_controller.ts"
Cohesion: 0.60
Nodes (4): handleGetIngredientStockStatus(), handleGetTotalIngredients(), getIngredientStockStatus(), getTotalIngredients()

## Knowledge Gaps
- **12 isolated node(s):** `available`, `exported`, `faulty`, `expired`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 307 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Kế hoạch dọn dẹp và nâng cấp` connect `Quy trình phát triển — Brewing Manager` to `AddNewRecipeModal.tsx`, `app.ts`?**
  _High betweenness centrality (0.216) - this node is a cross-community bridge._
- **What connects `available`, `exported`, `faulty` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.08404088050314465 - nodes in this community are weakly interconnected._
- **Why does `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢 ✅ Đã làm 4.1–4.5 (nhánh `feature/ux-upgrade`), 4.6 chờ chọn hướng` connect `AddNewRecipeModal.tsx` to `MonthlyBatchStats.tsx`, `Quy trình phát triển — Brewing Manager`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.047872340425531915 - nodes in this community are weakly interconnected._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `MonthlyBatchStats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0749063670411985 - nodes in this community are weakly interconnected._