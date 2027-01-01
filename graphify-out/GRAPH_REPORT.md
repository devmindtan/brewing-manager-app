# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 196 files · ~63,077 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .example 1, .toml 1)

## Summary
- 1219 nodes · 4029 edges · 78 communities (55 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 77 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c70f329d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- CRUD_API_Supplier.tsx
- CRUD_recipe.ts
- DashboardBatchManager.tsx
- scripts
- schema.ts
- dependencies
- server/package.json
- controllers/pagination.ts
- api_beer_product.ts
- devDependencies
- AddNewBeerProductModal.tsx
- client/package.json
- send_email.ts
- CRUD_ingredient.ts
- compilerOptions
- CRUD_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- dependencies
- components.json
- prisma.ts
- Quy trình phát triển — Brewing Manager
- CRUD_API_Batch.tsx
- compilerOptions
- express
- App.tsx
- db.mjs
- CRUD_API_User.tsx
- with_server.py
- Ingredient
- 20250807075645_init/migration.sql
- IngredientUpdateModal.tsx
- Web Application Testing
- compilerOptions
- vite.config.ts
- api.ts
- cn
- client/tsconfig.json
- scripts
- CRUD_API_Product.tsx
- scripts
- sonner.tsx
- Props
- React + TypeScript + Vite
- AddNewIngredient.tsx
- Props
- pagination_API.tsx
- Brewing Manager — hướng dẫn cho Claude
- .claude/CLAUDE.md
- Frontend Design
- AddNewBeerProductModal
- search_API.tsx
- ref_axios
- vercel.json
- CountdownTimer
- CRUD_API_Ingredient.tsx
- tfidfService.ts
- AddNewBatchModal.tsx
- BeerProductStatusUI
- tailwindcss-animate
- mammoth@^1.9.1
- @radix-ui/react-dropdown-menu
- @radix-ui/react-collapsible
- @radix-ui/react-label
- CRUD_API_type.tsx
- @radix-ui/react-select
- @radix-ui/react-slot
- react-day-picker
- @tabler/icons-react
- renderNewBatchEmail.tsx
- getIngredientByIdAPI
- prisma

## God Nodes (most connected - your core abstractions)
1. `cn()` - 116 edges
2. `Button()` - 83 edges
3. `Separator()` - 80 edges
4. `react` - 70 edges
5. `DialogContent()` - 62 edges
6. `DialogFooter()` - 60 edges
7. `DialogHeader()` - 60 edges
8. `DialogTitle()` - 60 edges
9. `Dialog()` - 59 edges
10. `Input()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Quy trình bắt buộc` --references--> `sendError()`  [INFERRED]
  CLAUDE.md → server/lib/http.ts
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢` --references--> `TemperatureLog`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/services/test/test_API.tsx
- `Server (`server/`) — Express 5 + Prisma + PostgreSQL` --references--> `verifyDevice()`  [INFERRED]
  docs/WORKFLOW.md → server/middlewares/verifyDevice.ts
- `Server (`server/`) — Express 5 + Prisma + PostgreSQL` --references--> `verifySuperAdmin()`  [INFERRED]
  docs/WORKFLOW.md → server/middlewares/verifySuperAdmin .ts
- `Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`)` --references--> `verifyToken()`  [INFERRED]
  docs/UPGRADE_PLAN.md → server/middlewares/verifyToken.ts

## Import Cycles
- None detected.

## Communities (78 total, 23 thin omitted)

### Community 0 - "Button"
Cohesion: 0.13
Nodes (87): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogPortal() (+79 more)

### Community 1 - "CRUD_API_Supplier.tsx"
Cohesion: 0.15
Nodes (12): clearForm(), handleCreateSupplierAPI(), Props, handleDeleteSupplierAPI(), handleGetSupplierByIdAPI(), Props, handleUpdateSupplierAPI(), createNewSupplierAPI() (+4 more)

### Community 2 - "CRUD_recipe.ts"
Cohesion: 0.21
Nodes (16): handleCreateRecipe(), handleDeleteRecipeById(), handleGetAllRecipes(), handleGetRecipeById(), handleUpdateRecipeById(), handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes() (+8 more)

### Community 3 - "DashboardBatchManager.tsx"
Cohesion: 0.06
Nodes (68): Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader(), CardTitle(), ChartConfig (+60 more)

### Community 4 - "scripts"
Cohesion: 0.12
Nodes (16): description, name, private, scripts, build, check, db:reset, db:setup (+8 more)

### Community 5 - "schema.ts"
Cohesion: 0.12
Nodes (18): zod, handleCreateType(), handleDeleteType(), handleGetAllTypes(), batchSchema, beerProductSchema, ingredientImportSchema, ingredientSchema (+10 more)

### Community 6 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, clsx@^2.1.1, date-fns@^4.1.0, jwt-decode@^4.0.0, lucide-react@^0.525.0, marked@^16.1.1, @radix-ui/react-alert-dialog@^1.1.14, @radix-ui/react-avatar@^1.1.10 (+19 more)

### Community 7 - "server/package.json"
Cohesion: 0.10
Nodes (26): nodemon, prisma, ts-node, @types/cors, @types/express, @types/jsonwebtoken, @types/nodemailer, author (+18 more)

### Community 8 - "controllers/pagination.ts"
Cohesion: 0.14
Nodes (18): bcryptjs, date-fns-tz, @prisma/client, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationRecipe(), prisma (+10 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.25
Nodes (12): handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), createNewBeerProduct(), deleteBeerProductById() (+4 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (25): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, tw-animate-css@^1.3.5, @types/node@^24.0.15 (+17 more)

### Community 11 - "AddNewBeerProductModal.tsx"
Cohesion: 0.11
Nodes (21): Props, handleDeleteBeerProductById(), Props, handleGetAllBeerProductsAPI(), handleGetBeerProductByIdAPI(), Props, handleUpdateBeerProductByIdAPI(), BeerProduct (+13 more)

### Community 12 - "client/package.json"
Cohesion: 0.11
Nodes (18): axios@^1.10.0, class-variance-authority@^0.7.1, @radix-ui/react-dialog@^1.1.14, @radix-ui/react-popover@^1.1.14, react-select@^5.10.2, tailwind-merge@^3.3.1, turndown@^7.2.0, axios (+10 more)

### Community 13 - "send_email.ts"
Cohesion: 0.36
Nodes (5): nodemailer, handleSendAlertEmail(), nodemailer@^7.0.5, router, sendAlertEmail()

### Community 14 - "CRUD_ingredient.ts"
Cohesion: 0.15
Nodes (24): handleCreateIngredient(), handleCreateNewCost(), handleDeleteIngredientById(), handleGetAllIngredientById(), handleGetAllIngredients(), handleUpdateIngredientById(), handlePaginationIngredient(), handleGetIngredientStockStatus() (+16 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "CRUD_batch.ts"
Cohesion: 0.12
Nodes (31): handleCancelBacthById(), handleCreateBatch(), handleDeleteBacthById(), handleGetAllBatches(), handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateBatchById() (+23 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.30
Nodes (11): handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), sendError(), createNewProduct(), deleteProductById() (+3 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), createNewSupplier(), deleteSupplierById(), getAllSuppliers() (+2 more)

### Community 19 - "dependencies"
Cohesion: 0.14
Nodes (14): body-parser, cors, vietnamese-stopwords, dependencies, axios@^1.10.0, bcryptjs@^3.0.2, body-parser@^2.2.0, cors@^2.8.5 (+6 more)

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "prisma.ts"
Cohesion: 0.19
Nodes (16): jsonwebtoken, handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers(), handleGetUserById(), handleUpdateUserById(), handleUserLogin(), jsonwebtoken@^9.0.2 (+8 more)

### Community 22 - "Quy trình phát triển — Brewing Manager"
Cohesion: 0.10
Nodes (18): TemperatureLog, Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠, Giai đoạn 3 — Kiểm thử tự động 🟠, Giai đoạn 4 — Nâng cấp trải nghiệm 🟢, Kế hoạch dọn dẹp và nâng cấp, Thứ tự đề xuất, 1. Cài đặt lần đầu, 2. Chạy hằng ngày (+10 more)

### Community 23 - "CRUD_API_Batch.tsx"
Cohesion: 0.11
Nodes (18): handleCancelIngredientAPI(), handleGetAllBatchesAPI(), handleGetBatchesByIdAPI(), handleOpenFeedbackModal(), handleUpdateBatchByIdAPI(), handleUpdateFeedBackBatchSteps(), BatchInput, BatchStepFeedBack (+10 more)

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "express"
Cohesion: 0.08
Nodes (31): Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`), Server (`server/`) — Express 5 + Prisma + PostgreSQL, express, app, PUBLIC_ROUTES, handleImportIngredientById(), getLastestTempFromESP32(), getTempFromESP32() (+23 more)

### Community 26 - "App.tsx"
Cohesion: 0.16
Nodes (19): ActivityLogManager, App(), BatchManager, BeerProductManager, DashboardBatchManager, DashBoardManager, IngredientManager, ProductManager (+11 more)

### Community 27 - "db.mjs"
Cohesion: 0.15
Nodes (8): dotenv, embedded-postgres, dotenv@^17.2.0, embedded-postgres@17.12.0-beta.19, dataDir, pg, port, serverDir

### Community 28 - "CRUD_API_User.tsx"
Cohesion: 0.12
Nodes (15): handleGetUserByIdAPI(), clearForm(), handleCreateNewUserAPI(), handleUpdateUserById(), handleDeteleUserById(), handleGetAllUserAPI(), handleGetUserByIdAPI(), createNewUserAPI() (+7 more)

### Community 30 - "Ingredient"
Cohesion: 0.24
Nodes (11): Props, Props, Props, Props, Props, Props, Props, BatchIngredient (+3 more)

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.10
Nodes (35): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+27 more)

### Community 32 - "IngredientUpdateModal.tsx"
Cohesion: 0.20
Nodes (11): Select(), SelectContent(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), UpdateBeerProductModal(), IngredientUpdateModal() (+3 more)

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
Nodes (7): api, Props, handleGetActivityLogByIdAPI(), ActivityLog, getActivityLogByIdAPI(), LoginInput, StockStatus

### Community 37 - "cn"
Cohesion: 0.05
Nodes (76): AppSidebar(), data, NavUser(), SidebarItem(), SidebarItemProps, AlertDialogOverlay(), Avatar(), AvatarFallback() (+68 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, typecheck

### Community 40 - "CRUD_API_Product.tsx"
Cohesion: 0.20
Nodes (9): clearForm(), handleCreateNewProductAPI(), handleDeleteBeerProductById(), handleGetProductByIdAPI(), handleUpdateProductByIdAPI(), createNewProductAPI(), deleteProductByIdAPI(), getProductByIdAPI() (+1 more)

### Community 41 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:migrate, db:migrate:dev, db:reset, db:seed, db:setup, db:start (+4 more)

### Community 45 - "AddNewIngredient.tsx"
Cohesion: 0.14
Nodes (14): Textarea(), AddNewIngredient(), clearForm(), handleCreateIngredientAPI(), handleGetAllSuppliersAPI(), handleGetAllTypesAPI(), Props, Type (+6 more)

### Community 47 - "pagination_API.tsx"
Cohesion: 0.22
Nodes (8): handlePaginationAPI(), handlePaginationAPI(), handlePaginationAPI(), handlePaginationAPI(), paginationActivityLogAPI(), paginationBatchAPI(), paginationIngredientAPI(), paginationRecipeAPI()

### Community 48 - "Brewing Manager — hướng dẫn cho Claude"
Cohesion: 0.40
Nodes (4): Brewing Manager — hướng dẫn cho Claude, graphify, Local tooling (this repo), Quy trình bắt buộc

### Community 50 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 51 - "AddNewBeerProductModal"
Cohesion: 0.25
Nodes (9): AddNewBeerProductModal(), clearForm(), handleCreateBeerProductAPI(), handleGetAllCompletedBatchesAPI(), handleGetAllProductsAPI(), handleGetAllProductsAPI(), handleGetAllProductsAPI(), getAllCompletedBatchesAPI() (+1 more)

### Community 53 - "search_API.tsx"
Cohesion: 0.29
Nodes (6): handleSearchRecipeAPI(), handleSearchIngredientAPI(), handleSearchRecipeAPI(), searchBatchAPI(), searchIngredientAPI(), searchRecipeAPI()

### Community 54 - "ref_axios"
Cohesion: 0.40
Nodes (4): handleImportIngredientAPI(), resetForm(), ImportIngredient, importIngredientAPI()

### Community 58 - "CRUD_API_Ingredient.tsx"
Cohesion: 0.22
Nodes (7): handleDeleteIngredientAPI(), handleGetAllIngredientsAPI(), handleGetAllIngredientsAPI(), deleteIngredientByIdAPI(), getAllIngredientsAPI(), IngredientCostHistory, IngredientInput

### Community 59 - "tfidfService.ts"
Cohesion: 0.26
Nodes (11): searchBatch(), searchIngredient(), searchRecipe(), router, computeTfIdf(), tokenizeDocument(), Document, removeDiacritics() (+3 more)

### Community 60 - "AddNewBatchModal.tsx"
Cohesion: 0.27
Nodes (11): checkUser(), renderNewBatchEmail(), SelectValue(), AddNewBatchModal(), clearForm(), handleCreateBatchAPI(), handleGetAllRecipeAPI(), Props (+3 more)

### Community 61 - "BeerProductStatusUI"
Cohesion: 0.33
Nodes (6): BeerProductStatusUI, available, expired, exported, faulty, reserved

### Community 67 - "CRUD_API_type.tsx"
Cohesion: 0.40
Nodes (4): handleCreateTypeAPI(), handleDeleteTypeAPI(), createTypeAPI(), deleteTypeAPI()

### Community 75 - "renderNewBatchEmail.tsx"
Cohesion: 0.50
Nodes (3): BatchIngredient, BatchStep, FullBatch

### Community 76 - "getIngredientByIdAPI"
Cohesion: 0.50
Nodes (4): handleGetIngredientByIdAPI(), handleSelectIngredientToImport(), handleGetIngredientByIdAPI(), getIngredientByIdAPI()

## Knowledge Gaps
- **12 isolated node(s):** `available`, `exported`, `faulty`, `expired`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 259 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Kế hoạch dọn dẹp và nâng cấp` connect `Quy trình phát triển — Brewing Manager` to `express`?**
  _High betweenness centrality (0.380) - this node is a cross-community bridge._
- **What connects `available`, `exported`, `faulty` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.1260385005065856 - nodes in this community are weakly interconnected._
- **Why does `TemperatureLog` connect `Quy trình phát triển — Brewing Manager` to `DashboardBatchManager.tsx`, `api.ts`?**
  _High betweenness centrality (0.373) - this node is a cross-community bridge._
- **Should `DashboardBatchManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0608250526949714 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `schema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12105263157894737 - nodes in this community are weakly interconnected._