# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 225 files · ~66,493 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .example 1, .toml 1)

## Summary
- 1355 nodes · 4415 edges · 69 communities (54 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `049aa457`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- steps
- App.tsx
- MonthlyBatchStats.tsx
- scripts
- api_ingredient.ts
- dependencies
- server/package.json
- prisma.ts
- api_beer_product.ts
- devDependencies
- CRUD_API_BeerProduct.tsx
- badge.tsx
- dependencies
- CRUD_recipe.ts
- compilerOptions
- api_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- tfidfService.ts
- components.json
- handleCreateNewProductAPI
- Quy trình phát triển — Brewing Manager
- send_email.ts
- compilerOptions
- express
- sidebar.tsx
- db.mjs
- CRUD_API_User.tsx
- with_server.py
- cn
- 20250807075645_init/migration.sql
- CRUD_API_Batch.tsx
- Web Application Testing
- compilerOptions
- vite.config.ts
- api.ts
- NavUser.tsx
- client/tsconfig.json
- scripts
- CRUD_API_Recipe.tsx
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
- AppSidebar.tsx
- sheet.tsx
- vercel.json
- CRUD_API_Ingredient.tsx
- CRUD_API_Supplier.tsx
- app.ts
- Ingredient
- MainLayout.tsx
- e2e/helpers.ts
- sendError
- SidebarContextProps

## God Nodes (most connected - your core abstractions)
1. `cn()` - 120 edges
2. `Button()` - 87 edges
3. `react` - 71 edges
4. `DialogContent()` - 62 edges
5. `DialogHeader()` - 60 edges
6. `DialogFooter()` - 60 edges
7. `DialogTitle()` - 60 edges
8. `Dialog()` - 59 edges
9. `Separator()` - 58 edges
10. `Input()` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`)` --references--> `formatVNDateTime()`  [INFERRED]
  docs/UPGRADE_PLAN.md → server/lib/format.ts
- `Quy trình bắt buộc` --references--> `sendError()`  [INFERRED]
  CLAUDE.md → server/lib/http.ts
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢 ✅ Đã làm 4.1–4.6 (nhánh `feature/ux-upgrade`, `feature/ui-redesign`)` --references--> `TemperatureLog`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/services/temperature_API.tsx
- `Client (`client/`) — React 19 + Vite + Tailwind + shadcn/ui` --references--> `formatDateTime()`  [INFERRED]
  docs/WORKFLOW.md → client/src/lib/format.ts
- `Client (`client/`) — React 19 + Vite + Tailwind + shadcn/ui` --references--> `formatNumber()`  [INFERRED]
  docs/WORKFLOW.md → client/src/lib/format.ts

## Import Cycles
- None detected.

## Communities (69 total, 15 thin omitted)

### Community 0 - "Button"
Cohesion: 0.10
Nodes (95): checkUser(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+87 more)

### Community 1 - "steps"
Cohesion: 0.05
Nodes (47): name, runs-on, steps, concurrency, cancel-in-progress, group, env, name (+39 more)

### Community 2 - "App.tsx"
Cohesion: 0.15
Nodes (22): ActivityLogManager, App(), BatchManager, BeerProductManager, DashboardBatchManager, DashBoardManager, IngredientManager, ProductManager (+14 more)

### Community 3 - "MonthlyBatchStats.tsx"
Cohesion: 0.07
Nodes (60): @tanstack/react-query@^5.109.0, Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader(), CardTitle() (+52 more)

### Community 4 - "scripts"
Cohesion: 0.11
Nodes (18): description, name, private, scripts, build, check, db:reset, db:setup (+10 more)

### Community 5 - "api_ingredient.ts"
Cohesion: 0.25
Nodes (11): handleCreateType(), handleDeleteType(), handleGetAllTypes(), handleGetIngredientStockStatus(), handleGetTotalIngredients(), typeSchema, createType(), deleteType() (+3 more)

### Community 6 - "dependencies"
Cohesion: 0.05
Nodes (54): dependencies, axios@^1.10.0, clsx@^2.1.1, @fontsource/ibm-plex-sans@^6.0.2, jwt-decode@^4.0.0, lucide-react@^0.525.0, mammoth@^1.9.1, marked@^16.1.1 (+46 more)

### Community 7 - "server/package.json"
Cohesion: 0.08
Nodes (32): nodemon, prisma, supertest, ts-node, @types/cors, @types/express, @types/jsonwebtoken, @types/nodemailer (+24 more)

### Community 8 - "prisma.ts"
Cohesion: 0.14
Nodes (20): date-fns-tz, @prisma/client, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationBatch(), handlePaginationIngredient(), handlePaginationRecipe() (+12 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.25
Nodes (12): handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), createNewBeerProduct(), deleteBeerProductById() (+4 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (26): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, @playwright/test@^1.66.1, tw-animate-css@^1.3.5 (+18 more)

### Community 11 - "CRUD_API_BeerProduct.tsx"
Cohesion: 0.08
Nodes (23): clearForm(), handleCreateBeerProductAPI(), handleDeleteBeerProductById(), Props, Props, handleUpdateBeerProductByIdAPI(), BeerProduct, BeerProductStatusDB (+15 more)

### Community 12 - "badge.tsx"
Cohesion: 0.33
Nodes (6): class-variance-authority@^0.7.1, @radix-ui/react-slot@^1.2.3, Badge(), badgeVariants, class-variance-authority, @radix-ui/react-slot

### Community 13 - "dependencies"
Cohesion: 0.17
Nodes (12): bcryptjs, cors, date-fns, zod, dependencies, bcryptjs@^3.0.2, cors@^2.8.5, date-fns@^4.1.0 (+4 more)

### Community 14 - "CRUD_recipe.ts"
Cohesion: 0.13
Nodes (23): handleCreateRecipe(), handleDeleteRecipeById(), handleGetAllRecipes(), handleGetRecipeById(), handleUpdateRecipeById(), handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes() (+15 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "api_batch.ts"
Cohesion: 0.08
Nodes (49): handleCancelBacthById(), handleCreateBatch(), handleDeleteBacthById(), handleGetAllBatches(), handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateBatchById() (+41 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), createNewProduct(), deleteProductById(), getAllProducts() (+2 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.35
Nodes (10): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), createNewSupplier(), deleteSupplierById(), getAllSuppliers() (+2 more)

### Community 19 - "tfidfService.ts"
Cohesion: 0.23
Nodes (13): vietnamese-stopwords, vietnamese-stopwords@^0.0.2, computeTfIdf(), tokenizeDocument(), docText(), Document, matchesQuery(), normalize() (+5 more)

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "handleCreateNewProductAPI"
Cohesion: 0.67
Nodes (3): clearForm(), handleCreateNewProductAPI(), createNewProductAPI()

### Community 22 - "Quy trình phát triển — Brewing Manager"
Cohesion: 0.12
Nodes (15): Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`), Giai đoạn 3 — Kiểm thử tự động 🟠 ✅ Đã làm (nhánh `test/automated-tests`), Kế hoạch dọn dẹp và nâng cấp, Thứ tự đề xuất, 1. Cài đặt lần đầu, 2. Chạy hằng ngày, 3. Quy trình cho một tác vụ, 5. Kiểm thử tự động (+7 more)

### Community 23 - "send_email.ts"
Cohesion: 0.27
Nodes (7): dotenv, nodemailer, handleSendAlertEmail(), dotenv@^17.2.0, nodemailer@^7.0.5, router, sendAlertEmail()

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "express"
Cohesion: 0.09
Nodes (31): 4. Cấu trúc và quy ước code, Server (`server/`) — Express 5 + Prisma + PostgreSQL, express, jsonwebtoken, handleImportIngredientById(), handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers() (+23 more)

### Community 26 - "sidebar.tsx"
Cohesion: 0.14
Nodes (19): SidebarContext, SidebarGroup(), SidebarGroupAction(), SidebarGroupContent(), SidebarInput(), SidebarMenuAction(), SidebarMenuBadge(), SidebarMenuButton() (+11 more)

### Community 27 - "db.mjs"
Cohesion: 0.18
Nodes (6): embedded-postgres, embedded-postgres@17.12.0-beta.19, dataDir, pg, port, serverDir

### Community 28 - "CRUD_API_User.tsx"
Cohesion: 0.18
Nodes (10): clearForm(), handleCreateNewUserAPI(), handleUpdateUserById(), handleDeteleUserById(), createNewUserAPI(), deleteUserByIdAPI(), Role, ADMIN (+2 more)

### Community 30 - "cn"
Cohesion: 0.17
Nodes (12): AvatarImage(), Calendar(), CalendarDayButton(), PopoverContent(), SelectLabel(), SelectSeparator(), SidebarMenuSkeleton(), Skeleton() (+4 more)

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.09
Nodes (37): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+29 more)

### Community 32 - "CRUD_API_Batch.tsx"
Cohesion: 0.12
Nodes (17): handleCancelIngredientAPI(), handleOpenFeedbackModal(), handleUpdateBatchByIdAPI(), handleUpdateFeedBackBatchSteps(), handleGetAllCompletedBatchesAPI(), BatchIngredient, BatchInput, BatchStepFeedBack (+9 more)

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
Cohesion: 0.11
Nodes (16): api, Props, handleDeleteBeerProductById(), handleUpdateProductByIdAPI(), handleCreateTypeAPI(), handleDeleteTypeAPI(), handleImportIngredientAPI(), resetForm() (+8 more)

### Community 37 - "NavUser.tsx"
Cohesion: 0.14
Nodes (20): NavUser(), handleGetUserByIdAPI(), Avatar(), AvatarFallback(), DropdownMenu(), DropdownMenuCheckboxItem(), DropdownMenuContent(), DropdownMenuGroup() (+12 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, e2e, lint, preview, typecheck

### Community 40 - "CRUD_API_Recipe.tsx"
Cohesion: 0.14
Nodes (15): handleGetAllRecipeAPI(), clearForm(), handleCreateRecipeAPI(), handleDeleteRecipeByIdAPI(), handleUpdateRecipeByIdAPI(), UserInfo, createRecipeAPI(), deleteRecipeByIdAPI() (+7 more)

### Community 41 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, db:generate, db:migrate, db:migrate:dev, db:reset, db:seed, db:setup (+7 more)

### Community 47 - "AddNewRecipeModal.tsx"
Cohesion: 0.06
Nodes (83): pageItems(), PaginationBar(), Props, StatusTag(), TONES, Props, TableStatus(), Table() (+75 more)

### Community 48 - "Brewing Manager — hướng dẫn cho Claude"
Cohesion: 0.40
Nodes (4): Brewing Manager — hướng dẫn cho Claude, graphify, Local tooling (this repo), Quy trình bắt buộc

### Community 50 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 51 - "prisma.ts"
Cohesion: 0.23
Nodes (11): vitest, vitest@^4.1.12, api(), createUser(), loginAs(), resetDb(), auth(), createIngredient() (+3 more)

### Community 53 - "AppSidebar.tsx"
Cohesion: 0.26
Nodes (11): AppSidebar(), SidebarItem(), SidebarItemProps, Collapsible(), CollapsibleContent(), CollapsibleTrigger(), SidebarContent(), SidebarFooter() (+3 more)

### Community 54 - "sheet.tsx"
Cohesion: 0.26
Nodes (9): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+1 more)

### Community 57 - "CRUD_API_Ingredient.tsx"
Cohesion: 0.18
Nodes (9): clearForm(), handleCreateIngredientAPI(), handleDeleteIngredientAPI(), handleUpdateIngredientByIdAPI(), createIngredientAPI(), deleteIngredientByIdAPI(), IngredientCostHistory, IngredientInput (+1 more)

### Community 58 - "CRUD_API_Supplier.tsx"
Cohesion: 0.18
Nodes (10): clearForm(), handleCreateSupplierAPI(), Props, handleDeleteSupplierAPI(), Props, handleUpdateSupplierAPI(), createNewSupplierAPI(), deleteSupplierByIdAPI() (+2 more)

### Community 59 - "app.ts"
Cohesion: 0.12
Nodes (18): Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`), app, PUBLIC_ROUTES, makeSearchHandler(), searchBatch, searchIngredient, searchRecipe, verifyToken() (+10 more)

### Community 60 - "Ingredient"
Cohesion: 0.14
Nodes (14): BatchIngredient, BatchStep, FullBatch, renderNewBatchEmail(), clearForm(), handleCreateBatchAPI(), Props, Props (+6 more)

### Community 61 - "MainLayout.tsx"
Cohesion: 0.60
Nodes (5): SidebarInset(), SidebarProvider(), SidebarTrigger(), Layout(), PageLoading()

### Community 62 - "e2e/helpers.ts"
Cohesion: 0.30
Nodes (6): login(), PASSWORD, USERNAME, watchErrors(), PAGES, @playwright/test

### Community 63 - "sendError"
Cohesion: 0.29
Nodes (13): getLastestTempFromESP32(), getTempFromESP32(), handleGetAllTemps(), handlePostTempFromESP32(), parseBatchId(), parseTemperature(), save(), sendError() (+5 more)

## Knowledge Gaps
- **12 isolated node(s):** `available`, `exported`, `faulty`, `expired`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 314 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Kế hoạch dọn dẹp và nâng cấp` connect `Quy trình phát triển — Brewing Manager` to `AddNewRecipeModal.tsx`, `app.ts`?**
  _High betweenness centrality (0.221) - this node is a cross-community bridge._
- **What connects `available`, `exported`, `faulty` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10465318926455211 - nodes in this community are weakly interconnected._
- **Why does `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢 ✅ Đã làm 4.1–4.6 (nhánh `feature/ux-upgrade`, `feature/ui-redesign`)` connect `AddNewRecipeModal.tsx` to `MonthlyBatchStats.tsx`, `Quy trình phát triển — Brewing Manager`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.047872340425531915 - nodes in this community are weakly interconnected._
- **Should `MonthlyBatchStats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07140538786108407 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._