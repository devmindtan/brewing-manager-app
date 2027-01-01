# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 193 files · ~62,576 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .example 1, .toml 1)

## Summary
- 1207 nodes · 3977 edges · 71 communities (46 shown, 25 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 75 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `156db7e7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- IngredientManager.tsx
- api_recipe.ts
- DashboardBatchManager.tsx
- scripts
- CRUD_recipe.ts
- dependencies
- devDependencies
- controllers/pagination.ts
- api_beer_product.ts
- devDependencies
- BeerProductStatusDB
- client/package.json
- express
- CRUD_ingredient.ts
- compilerOptions
- CRUD_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- server/package.json
- components.json
- prisma.ts
- Quy trình phát triển — Brewing Manager
- CRUD_API_Batch.tsx
- compilerOptions
- test_api.ts
- Batch
- db.mjs
- CRUD_API_User.tsx
- with_server.py
- Ingredient
- 20250807075645_init/migration.sql
- prisma
- Web Application Testing
- compilerOptions
- vite.config.ts
- @types/jsonwebtoken
- cn
- client/tsconfig.json
- scripts
- CRUD_API_Recipe.tsx
- scripts
- sonner.tsx
- Props
- React + TypeScript + Vite
- Props
- Props
- @types/node@^24.0.13
- Brewing Manager — hướng dẫn cho Claude
- .claude/CLAUDE.md
- Frontend Design
- ref_axios
- vercel.json
- CRUD_API_Ingredient.tsx
- tfidfService.ts
- renderNewBatchEmail.tsx
- BeerProductStatusUI
- tailwindcss-animate
- mammoth@^1.9.1
- @radix-ui/react-dropdown-menu
- @radix-ui/react-collapsible
- @radix-ui/react-label
- @radix-ui/react-select
- @radix-ui/react-slot
- react-day-picker
- @tabler/icons-react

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
- `Giai đoạn 1 — Bảo mật và đúng đắn 🔴` --references--> `verifyToken()`  [INFERRED]
  docs/UPGRADE_PLAN.md → server/middlewares/verifyToken.ts
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢` --references--> `TemperatureLog`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/services/test/test_API.tsx
- `BatchIngredient` --references--> `Ingredient`  [EXTRACTED]
  client/src/services/CRUD/CRUD_API_Batch.tsx → client/src/services/CRUD/CRUD_API_Ingredient.tsx
- `BatchIngredient` --references--> `Ingredient`  [EXTRACTED]
  client/src/components/SendMail/renderNewBatchEmail.tsx → client/src/services/CRUD/CRUD_API_Ingredient.tsx

## Import Cycles
- None detected.

## Communities (71 total, 25 thin omitted)

### Community 0 - "Button"
Cohesion: 0.09
Nodes (109): checkUser(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+101 more)

### Community 1 - "IngredientManager.tsx"
Cohesion: 0.06
Nodes (75): Badge(), badgeVariants, Table(), TableBody(), TableCell(), TableHead(), TableHeader(), TableRow() (+67 more)

### Community 2 - "api_recipe.ts"
Cohesion: 0.47
Nodes (6): handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes(), getTop5RecipesMostUsed(), getTop5RecipesRecentlyUpdated(), getTotalRecipes()

### Community 3 - "DashboardBatchManager.tsx"
Cohesion: 0.05
Nodes (79): ActivityLogManager, App(), BatchManager, BeerProductManager, DashboardBatchManager, DashBoardManager, IngredientManager, ProductManager (+71 more)

### Community 4 - "scripts"
Cohesion: 0.12
Nodes (16): description, name, private, scripts, build, check, db:reset, db:setup (+8 more)

### Community 5 - "CRUD_recipe.ts"
Cohesion: 0.13
Nodes (21): handleImportIngredientById(), handleCreateRecipe(), handleDeleteRecipeById(), handleGetRecipeById(), handleUpdateRecipeById(), beerProductSchema, ingredientImportSchema, productSchema (+13 more)

### Community 6 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, clsx@^2.1.1, date-fns@^4.1.0, jwt-decode@^4.0.0, lucide-react@^0.525.0, marked@^16.1.1, @radix-ui/react-alert-dialog@^1.1.14, @radix-ui/react-avatar@^1.1.10 (+19 more)

### Community 7 - "devDependencies"
Cohesion: 0.15
Nodes (13): nodemon, ts-node, @types/cors, @types/express, @types/nodemailer, devDependencies, nodemon@^3.1.10, ts-node@^10.9.2 (+5 more)

### Community 8 - "controllers/pagination.ts"
Cohesion: 0.12
Nodes (23): bcryptjs, date-fns-tz, @prisma/client, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationBatch(), handlePaginationIngredient() (+15 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.22
Nodes (13): handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), sendError(), createNewBeerProduct() (+5 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (25): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, tw-animate-css@^1.3.5, @types/node@^24.0.15 (+17 more)

### Community 11 - "BeerProductStatusDB"
Cohesion: 0.33
Nodes (6): BeerProductStatusDB, available, expired, exported, faulty, reserved

### Community 12 - "client/package.json"
Cohesion: 0.11
Nodes (18): axios@^1.10.0, class-variance-authority@^0.7.1, @radix-ui/react-dialog@^1.1.14, @radix-ui/react-popover@^1.1.14, react-select@^5.10.2, tailwind-merge@^3.3.1, turndown@^7.2.0, axios (+10 more)

### Community 13 - "express"
Cohesion: 0.09
Nodes (23): cors, dotenv, nodemailer, zod, app, handleSendAlertEmail(), dependencies, bcryptjs@^3.0.2 (+15 more)

### Community 14 - "CRUD_ingredient.ts"
Cohesion: 0.14
Nodes (25): handleCreateIngredient(), handleCreateNewCost(), handleDeleteIngredientById(), handleGetAllIngredientById(), handleGetAllIngredients(), handleUpdateIngredientById(), handleCreateType(), handleDeleteType() (+17 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "CRUD_batch.ts"
Cohesion: 0.12
Nodes (32): handleCancelBacthById(), handleCreateBatch(), handleDeleteBacthById(), handleGetAllBatches(), handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateBatchById() (+24 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), createNewProduct(), deleteProductById(), getAllProducts() (+2 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), createNewSupplier(), deleteSupplierById(), getAllSuppliers() (+2 more)

### Community 19 - "server/package.json"
Cohesion: 0.12
Nodes (15): body-parser, author, axios@^1.10.0, body-parser@^2.2.0, date-fns@^4.1.0, description, axios, date-fns (+7 more)

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "prisma.ts"
Cohesion: 0.19
Nodes (15): handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers(), handleGetUserById(), handleUpdateUserById(), handleUserLogin(), userSchema, verifySuperAdmin() (+7 more)

### Community 22 - "Quy trình phát triển — Brewing Manager"
Cohesion: 0.10
Nodes (19): Giai đoạn 1 — Bảo mật và đúng đắn 🔴, Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠, Giai đoạn 3 — Kiểm thử tự động 🟠, Kế hoạch dọn dẹp và nâng cấp, Thứ tự đề xuất, 1. Cài đặt lần đầu, 2. Chạy hằng ngày, 3. Quy trình cho một tác vụ (+11 more)

### Community 23 - "CRUD_API_Batch.tsx"
Cohesion: 0.14
Nodes (14): handleCancelIngredientAPI(), handleUpdateBatchByIdAPI(), handleUpdateFeedBackBatchSteps(), handleGetAllCompletedBatchesAPI(), BatchIngredient, BatchInput, BatchStepFeedBack, BatchUpdate (+6 more)

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "test_api.ts"
Cohesion: 0.20
Nodes (12): express, jsonwebtoken, getLastestTempFromESP32(), getTempFromESP32(), handleGetAllTemps(), handlePostTempFromESP32(), AuthenticatedRequest, JwtUserPayload (+4 more)

### Community 26 - "Batch"
Cohesion: 0.33
Nodes (6): Props, Props, Props, Props, Batch, BatchSteps

### Community 27 - "db.mjs"
Cohesion: 0.18
Nodes (6): embedded-postgres, embedded-postgres@17.12.0-beta.19, dataDir, pg, port, serverDir

### Community 28 - "CRUD_API_User.tsx"
Cohesion: 0.13
Nodes (14): Props, clearForm(), handleCreateNewUserAPI(), Props, handleUpdateUserById(), Props, handleDeteleUserById(), createNewUserAPI() (+6 more)

### Community 30 - "Ingredient"
Cohesion: 0.24
Nodes (11): Props, Props, Props, Props, Props, Props, Props, RecipeIngredient (+3 more)

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.10
Nodes (35): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+27 more)

### Community 33 - "Web Application Testing"
Cohesion: 0.25
Nodes (7): Best Practices, Common Pitfall, Decision Tree: Choosing Your Approach, Example: Using with_server.py, Reconnaissance-Then-Action Pattern, Reference Files, Web Application Testing

### Community 34 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, esModuleInterop, module, outDir, rootDir, strict, target, include

### Community 35 - "vite.config.ts"
Cohesion: 0.25
Nodes (6): @tailwindcss/vite@^4.1.11, vite@^6.3.5, @vitejs/plugin-react@^4.6.0, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 37 - "cn"
Cohesion: 0.05
Nodes (76): AppSidebar(), data, NavUser(), handleGetUserByIdAPI(), SidebarItem(), SidebarItemProps, Avatar(), AvatarFallback() (+68 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, typecheck

### Community 40 - "CRUD_API_Recipe.tsx"
Cohesion: 0.15
Nodes (12): handleGetAllRecipeAPI(), clearForm(), handleCreateRecipeAPI(), handleDeleteRecipeByIdAPI(), handleUpdateRecipeByIdAPI(), createRecipeAPI(), deleteRecipeByIdAPI(), getAllRecipesAPI() (+4 more)

### Community 41 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:migrate, db:migrate:dev, db:reset, db:seed, db:setup, db:start (+4 more)

### Community 48 - "Brewing Manager — hướng dẫn cho Claude"
Cohesion: 0.40
Nodes (4): Brewing Manager — hướng dẫn cho Claude, graphify, Local tooling (this repo), Quy trình bắt buộc

### Community 50 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 54 - "ref_axios"
Cohesion: 0.25
Nodes (5): handleImportIngredientAPI(), resetForm(), ImportIngredient, importIngredientAPI(), sendAlertEmailAPI()

### Community 58 - "CRUD_API_Ingredient.tsx"
Cohesion: 0.14
Nodes (12): clearForm(), handleCreateIngredientAPI(), handleDeleteIngredientAPI(), handleUpdateIngredientByIdAPI(), Props, Props, createIngredientAPI(), deleteIngredientByIdAPI() (+4 more)

### Community 59 - "tfidfService.ts"
Cohesion: 0.19
Nodes (14): vietnamese-stopwords, handleGetAllRecipes(), searchIngredient(), searchRecipe(), vietnamese-stopwords@^0.0.2, getAllRecipes(), router, computeTfIdf() (+6 more)

### Community 60 - "renderNewBatchEmail.tsx"
Cohesion: 0.25
Nodes (7): BatchIngredient, BatchStep, FullBatch, renderNewBatchEmail(), clearForm(), handleCreateBatchAPI(), createBatchAPI()

### Community 61 - "BeerProductStatusUI"
Cohesion: 0.33
Nodes (6): BeerProductStatusUI, available, expired, exported, faulty, reserved

## Knowledge Gaps
- **12 isolated node(s):** `available`, `expired`, `exported`, `faulty`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 257 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Kế hoạch dọn dẹp và nâng cấp` connect `Quy trình phát triển — Brewing Manager` to `DashboardBatchManager.tsx`?**
  _High betweenness centrality (0.355) - this node is a cross-community bridge._
- **What connects `available`, `expired`, `exported` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.09007930570103247 - nodes in this community are weakly interconnected._
- **Why does `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢` connect `DashboardBatchManager.tsx` to `Quy trình phát triển — Brewing Manager`?**
  _High betweenness centrality (0.351) - this node is a cross-community bridge._
- **Should `IngredientManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.055040197897340756 - nodes in this community are weakly interconnected._
- **Should `DashboardBatchManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05006662859318484 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._