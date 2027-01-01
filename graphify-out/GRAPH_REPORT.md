# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 196 files · ~62,788 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .example 1, .toml 1)

## Summary
- 1204 nodes · 4016 edges · 72 communities (54 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 78 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `247dc5a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- CRUD_API_Supplier.tsx
- api_recipe.ts
- DashboardBatchManager.tsx
- scripts
- api_ingredient.ts
- dependencies
- server/package.json
- CRUD_batch_service.ts
- api_beer_product.ts
- devDependencies
- CRUD_API_BeerProduct.tsx
- client/package.json
- send_email.ts
- CRUD_batch.ts
- compilerOptions
- api_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- dependencies
- components.json
- DashboardBatchManager.tsx
- api_temperature.ts
- CRUD_API_Batch.tsx
- compilerOptions
- express
- App.tsx
- db.mjs
- CRUD_API_User.tsx
- with_server.py
- Ingredient
- 20250807075645_init/migration.sql
- AddNewRecipeModal.tsx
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
- Props
- Props
- react
- Brewing Manager — hướng dẫn cho Claude
- .claude/CLAUDE.md
- Frontend Design
- prisma.ts
- CRUD_API_Recipe.tsx
- ref_axios
- vercel.json
- CountdownTimer
- CRUD_API_Ingredient.tsx
- tfidfService.ts
- handleCreateBatchAPI
- Check.tsx
- Batch
- BeerProductStatusDB
- @radix-ui/react-dropdown-menu
- Supplier
- react-dom
- tailwindcss@^4.1.11
- prisma

## God Nodes (most connected - your core abstractions)
1. `cn()` - 116 edges
2. `Button()` - 83 edges
3. `Separator()` - 80 edges
4. `react` - 70 edges
5. `DialogContent()` - 62 edges
6. `DialogHeader()` - 60 edges
7. `DialogFooter()` - 60 edges
8. `DialogTitle()` - 60 edges
9. `Dialog()` - 59 edges
10. `Input()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`)` --references--> `formatVNDateTime()`  [INFERRED]
  docs/UPGRADE_PLAN.md → server/lib/format.ts
- `Quy trình bắt buộc` --references--> `sendError()`  [INFERRED]
  CLAUDE.md → server/lib/http.ts
- `Server (`server/`) — Express 5 + Prisma + PostgreSQL` --references--> `verifySuperAdmin()`  [INFERRED]
  docs/WORKFLOW.md → server/middlewares/verifySuperAdmin.ts
- `Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`)` --references--> `verifyToken()`  [INFERRED]
  docs/UPGRADE_PLAN.md → server/middlewares/verifyToken.ts
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢` --references--> `TemperatureLog`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/services/temperature_API.tsx

## Import Cycles
- None detected.

## Communities (72 total, 18 thin omitted)

### Community 0 - "Button"
Cohesion: 0.12
Nodes (79): checkUser(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+71 more)

### Community 1 - "CRUD_API_Supplier.tsx"
Cohesion: 0.17
Nodes (11): handleGetAllSuppliersAPI(), handleGetAllSuppliersAPI(), clearForm(), handleCreateSupplierAPI(), handleDeleteSupplierAPI(), handleGetAllSuppliersAPI(), handleUpdateSupplierAPI(), createNewSupplierAPI() (+3 more)

### Community 2 - "api_recipe.ts"
Cohesion: 0.40
Nodes (7): handleGetAllRecipes(), handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes(), getTop5RecipesMostUsed(), getTop5RecipesRecentlyUpdated(), getTotalRecipes()

### Community 3 - "DashboardBatchManager.tsx"
Cohesion: 0.13
Nodes (34): Card(), CardContent(), CardDescription(), CardFooter(), CardHeader(), CardTitle(), handleGetTotalBatchesByTimeAPI(), chartConfig (+26 more)

### Community 4 - "scripts"
Cohesion: 0.12
Nodes (16): description, name, private, scripts, build, check, db:reset, db:setup (+8 more)

### Community 5 - "api_ingredient.ts"
Cohesion: 0.23
Nodes (12): handleGetAllIngredientById(), handleGetAllIngredients(), handleCreateType(), handleDeleteType(), handleGetAllTypes(), handleGetIngredientStockStatus(), handleGetTotalIngredients(), createType() (+4 more)

### Community 6 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, axios@^1.10.0, lucide-react@^0.525.0, mammoth@^1.9.1, @radix-ui/react-avatar@^1.1.10, @radix-ui/react-collapsible@^1.1.11, @radix-ui/react-label@^2.1.7, @radix-ui/react-popover@^1.1.14 (+20 more)

### Community 7 - "server/package.json"
Cohesion: 0.10
Nodes (26): nodemon, prisma, ts-node, @types/cors, @types/express, @types/jsonwebtoken, @types/nodemailer, author (+18 more)

### Community 8 - "CRUD_batch_service.ts"
Cohesion: 0.15
Nodes (22): date-fns-tz, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationBatch(), handlePaginationIngredient(), handlePaginationRecipe(), router (+14 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.25
Nodes (12): handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), createNewBeerProduct(), deleteBeerProductById() (+4 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (25): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, tw-animate-css@^1.3.5, @types/node@^24.0.15 (+17 more)

### Community 11 - "CRUD_API_BeerProduct.tsx"
Cohesion: 0.13
Nodes (14): clearForm(), handleCreateBeerProductAPI(), handleDeleteBeerProductById(), handleUpdateBeerProductByIdAPI(), BeerProductStatusMapToDB, BeerProductStatusUI, available, expired (+6 more)

### Community 12 - "client/package.json"
Cohesion: 0.10
Nodes (20): class-variance-authority@^0.7.1, clsx@^2.1.1, marked@^16.1.1, @radix-ui/react-alert-dialog@^1.1.14, @radix-ui/react-dialog@^1.1.14, @radix-ui/react-select@^2.2.5, @radix-ui/react-slot@^1.2.3, @radix-ui/react-tooltip@^1.2.7 (+12 more)

### Community 13 - "send_email.ts"
Cohesion: 0.27
Nodes (7): dotenv, nodemailer, handleSendAlertEmail(), dotenv@^17.2.0, nodemailer@^7.0.5, router, sendAlertEmail()

### Community 14 - "CRUD_batch.ts"
Cohesion: 0.09
Nodes (42): handleCancelBacthById(), handleCreateBatch(), handleDeleteBacthById(), handleUpdateBatchById(), handleCreateIngredient(), handleCreateNewCost(), handleDeleteIngredientById(), handleUpdateIngredientById() (+34 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "api_batch.ts"
Cohesion: 0.18
Nodes (15): handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateFeedbackBatchStep(), handleGetBatchSummaryByDateRange(), handleGetTotalBatches(), handleGetTotalBatchesByTime(), getBatchStepById() (+7 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), createNewProduct(), deleteProductById(), getAllProducts() (+2 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), createNewSupplier(), deleteSupplierById(), getAllSuppliers() (+2 more)

### Community 19 - "dependencies"
Cohesion: 0.13
Nodes (15): cors, date-fns, jsonwebtoken, vietnamese-stopwords, zod, dependencies, bcryptjs@^3.0.2, cors@^2.8.5 (+7 more)

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "DashboardBatchManager.tsx"
Cohesion: 0.15
Nodes (19): CardAction(), ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartStyle(), ChartTooltipContent() (+11 more)

### Community 22 - "api_temperature.ts"
Cohesion: 0.07
Nodes (29): TemperatureLog, Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`), Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`), Giai đoạn 3 — Kiểm thử tự động 🟠, Giai đoạn 4 — Nâng cấp trải nghiệm 🟢, Kế hoạch dọn dẹp và nâng cấp, Thứ tự đề xuất, 1. Cài đặt lần đầu (+21 more)

### Community 23 - "CRUD_API_Batch.tsx"
Cohesion: 0.12
Nodes (16): handleCancelIngredientAPI(), handleOpenFeedbackModal(), handleUpdateBatchByIdAPI(), handleUpdateFeedBackBatchSteps(), handleGetAllCompletedBatchesAPI(), BatchInput, BatchStepFeedBack, BatchUpdate (+8 more)

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "express"
Cohesion: 0.09
Nodes (31): express, app, PUBLIC_ROUTES, handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers(), handleGetUserById(), handleUpdateUserById() (+23 more)

### Community 26 - "App.tsx"
Cohesion: 0.18
Nodes (15): ActivityLogManager, App(), BatchManager, BeerProductManager, DashboardBatchManager, DashBoardManager, IngredientManager, ProductManager (+7 more)

### Community 27 - "db.mjs"
Cohesion: 0.18
Nodes (6): embedded-postgres, embedded-postgres@17.12.0-beta.19, dataDir, pg, port, serverDir

### Community 28 - "CRUD_API_User.tsx"
Cohesion: 0.18
Nodes (10): clearForm(), handleCreateNewUserAPI(), handleUpdateUserById(), handleDeteleUserById(), createNewUserAPI(), deleteUserByIdAPI(), Role, ADMIN (+2 more)

### Community 30 - "Ingredient"
Cohesion: 0.20
Nodes (10): BatchIngredient, BatchStep, FullBatch, Props, Props, Props, Props, Props (+2 more)

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.10
Nodes (35): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+27 more)

### Community 32 - "AddNewRecipeModal.tsx"
Cohesion: 0.24
Nodes (16): Select(), SelectContent(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue(), AddNewRecipeModal() (+8 more)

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
Cohesion: 0.13
Nodes (11): api, Props, handleCreateTypeAPI(), handleDeleteTypeAPI(), handleLogin(), ActivityLog, createTypeAPI(), deleteTypeAPI() (+3 more)

### Community 37 - "cn"
Cohesion: 0.05
Nodes (75): AppSidebar(), NavUser(), handleGetUserByIdAPI(), SidebarItem(), SidebarItemProps, Avatar(), AvatarFallback(), AvatarImage() (+67 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, typecheck

### Community 40 - "CRUD_API_Product.tsx"
Cohesion: 0.17
Nodes (11): handleGetAllProductsAPI(), clearForm(), handleCreateNewProductAPI(), handleDeleteBeerProductById(), handleGetAllProductsAPI(), handleUpdateProductByIdAPI(), handleGetAllProductsAPI(), createNewProductAPI() (+3 more)

### Community 41 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:migrate, db:migrate:dev, db:reset, db:seed, db:setup, db:start (+4 more)

### Community 47 - "react"
Cohesion: 0.09
Nodes (53): Badge(), badgeVariants, Table(), TableBody(), TableCell(), TableHead(), TableHeader(), TableRow() (+45 more)

### Community 48 - "Brewing Manager — hướng dẫn cho Claude"
Cohesion: 0.40
Nodes (4): Brewing Manager — hướng dẫn cho Claude, graphify, Local tooling (this repo), Quy trình bắt buộc

### Community 50 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 51 - "prisma.ts"
Cohesion: 0.24
Nodes (8): bcryptjs, @prisma/client, prisma, IngredientInput, RecipeStepInput, LoginResult, UserData, PaginationOptions

### Community 53 - "CRUD_API_Recipe.tsx"
Cohesion: 0.20
Nodes (11): handleGetAllRecipeAPI(), Props, handleDeleteRecipeByIdAPI(), Props, deleteRecipeByIdAPI(), getAllRecipesAPI(), RecipeIngredient, RecipeIngredientInput (+3 more)

### Community 54 - "ref_axios"
Cohesion: 0.40
Nodes (4): handleImportIngredientAPI(), resetForm(), ImportIngredient, importIngredientAPI()

### Community 58 - "CRUD_API_Ingredient.tsx"
Cohesion: 0.13
Nodes (13): clearForm(), handleCreateIngredientAPI(), handleDeleteIngredientAPI(), handleGetIngredientByIdAPI(), handleSelectIngredientToImport(), handleUpdateIngredientByIdAPI(), handleGetIngredientByIdAPI(), createIngredientAPI() (+5 more)

### Community 59 - "tfidfService.ts"
Cohesion: 0.22
Nodes (14): handleGetAllBatches(), searchBatch(), searchIngredient(), searchRecipe(), getAllBatches(), getAllIngredients(), getAllRecipes(), computeTfIdf() (+6 more)

### Community 60 - "handleCreateBatchAPI"
Cohesion: 0.40
Nodes (5): renderNewBatchEmail(), clearForm(), handleCreateBatchAPI(), createBatchAPI(), sendAlertEmailAPI()

### Community 61 - "Check.tsx"
Cohesion: 0.33
Nodes (7): jwt-decode@^4.0.0, react-router-dom@^7.6.3, JwtUserPayload, redirectToLogin(), RequireAuth(), jwt-decode, react-router-dom

### Community 62 - "Batch"
Cohesion: 0.33
Nodes (6): Props, Props, Props, Props, Batch, BatchSteps

### Community 63 - "BeerProductStatusDB"
Cohesion: 0.33
Nodes (6): BeerProductStatusDB, available, expired, exported, faulty, reserved

### Community 65 - "Supplier"
Cohesion: 0.67
Nodes (3): Props, Props, Supplier

## Knowledge Gaps
- **12 isolated node(s):** `available`, `exported`, `faulty`, `expired`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 254 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TemperatureLog` connect `api_temperature.ts` to `DashboardBatchManager.tsx`, `api.ts`?**
  _High betweenness centrality (0.333) - this node is a cross-community bridge._
- **What connects `available`, `exported`, `faulty` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.12085989251343582 - nodes in this community are weakly interconnected._
- **Should `DashboardBatchManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1289198606271777 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `server/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09971509971509972 - nodes in this community are weakly interconnected._