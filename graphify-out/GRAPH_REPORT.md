# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 207 files · ~64,939 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .example 1, .toml 1)

## Summary
- 1292 nodes · 4150 edges · 72 communities (57 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14a7db96`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- steps
- api_recipe.ts
- App.tsx
- scripts
- CRUD_ingredient.ts
- dependencies
- server/package.json
- CRUD_batch_service.ts
- api_beer_product.ts
- devDependencies
- AddNewBeerProductModal.tsx
- client/package.json
- send_email.ts
- CRUD_recipe.ts
- compilerOptions
- api_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- tfidfService.ts
- components.json
- DashboardBatchManager.tsx
- Quy trình phát triển — Brewing Manager
- CRUD_API_Batch.tsx
- compilerOptions
- express
- NavUser.tsx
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
- AppSidebar.tsx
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
- tests/helpers.ts
- CRUD_API_Recipe.tsx
- utils.ts
- vercel.json
- IngredientManager
- CRUD_API_Ingredient.tsx
- tfidfService.ts
- renderNewBatchEmail.tsx
- sheet.tsx
- e2e/helpers.ts
- api_temperature.ts
- SidebarMenuButton
- BeerProductStatusUI
- statistic_ingredient_controller.ts
- SidebarContextProps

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
- `Giai đoạn 4 — Nâng cấp trải nghiệm 🟢` --references--> `TemperatureLog`  [INFERRED]
  docs/UPGRADE_PLAN.md → client/src/services/temperature_API.tsx
- `Server (`server/`) — Express 5 + Prisma + PostgreSQL` --references--> `verifyDevice()`  [INFERRED]
  docs/WORKFLOW.md → server/middlewares/verifyDevice.ts
- `Server (`server/`) — Express 5 + Prisma + PostgreSQL` --references--> `verifySuperAdmin()`  [INFERRED]
  docs/WORKFLOW.md → server/middlewares/verifySuperAdmin.ts

## Import Cycles
- None detected.

## Communities (72 total, 15 thin omitted)

### Community 0 - "Button"
Cohesion: 0.09
Nodes (94): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay() (+86 more)

### Community 1 - "steps"
Cohesion: 0.05
Nodes (47): name, runs-on, steps, concurrency, cancel-in-progress, group, env, name (+39 more)

### Community 2 - "api_recipe.ts"
Cohesion: 0.35
Nodes (8): handleGetAllRecipes(), handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes(), router, getTop5RecipesMostUsed(), getTop5RecipesRecentlyUpdated(), getTotalRecipes()

### Community 3 - "App.tsx"
Cohesion: 0.06
Nodes (60): recharts@^2.15.4, ActivityLogManager, App(), BatchManager, BeerProductManager, DashboardBatchManager, DashBoardManager, IngredientManager (+52 more)

### Community 4 - "scripts"
Cohesion: 0.11
Nodes (18): description, name, private, scripts, build, check, db:reset, db:setup (+10 more)

### Community 5 - "CRUD_ingredient.ts"
Cohesion: 0.15
Nodes (25): handleCreateIngredient(), handleCreateNewCost(), handleDeleteIngredientById(), handleGetAllIngredientById(), handleGetAllIngredients(), handleUpdateIngredientById(), handleCreateType(), handleDeleteType() (+17 more)

### Community 6 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, axios@^1.10.0, class-variance-authority@^0.7.1, clsx@^2.1.1, jwt-decode@^4.0.0, lucide-react@^0.525.0, mammoth@^1.9.1, marked@^16.1.1 (+23 more)

### Community 7 - "server/package.json"
Cohesion: 0.08
Nodes (32): nodemon, prisma, supertest, ts-node, @types/cors, @types/express, @types/jsonwebtoken, @types/nodemailer (+24 more)

### Community 8 - "CRUD_batch_service.ts"
Cohesion: 0.11
Nodes (25): date-fns-tz, @prisma/client, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationBatch(), handlePaginationIngredient(), handlePaginationRecipe() (+17 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.19
Nodes (15): express, handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), beerProductSchema (+7 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (26): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, @playwright/test@^1.66.1, tw-animate-css@^1.3.5 (+18 more)

### Community 11 - "AddNewBeerProductModal.tsx"
Cohesion: 0.10
Nodes (24): clearForm(), handleCreateBeerProductAPI(), handleGetAllCompletedBatchesAPI(), handleGetAllProductsAPI(), Props, handleGetAllBeerProductsAPI(), handleGetBeerProductByIdAPI(), handleGetAllProductsAPI() (+16 more)

### Community 12 - "client/package.json"
Cohesion: 0.09
Nodes (22): @radix-ui/react-avatar@^1.1.10, @radix-ui/react-collapsible@^1.1.11, @radix-ui/react-dialog@^1.1.14, @radix-ui/react-dropdown-menu@^2.1.15, @radix-ui/react-popover@^1.1.14, react-day-picker@^9.8.0, react-dom@^19.1.0, tailwind-merge@^3.3.1 (+14 more)

### Community 13 - "send_email.ts"
Cohesion: 0.13
Nodes (16): bcryptjs, cors, date-fns, dotenv, nodemailer, handleSendAlertEmail(), dependencies, bcryptjs@^3.0.2 (+8 more)

### Community 14 - "CRUD_recipe.ts"
Cohesion: 0.12
Nodes (24): handleCreateBatch(), handleImportIngredientById(), handleCreateRecipe(), handleDeleteRecipeById(), handleGetRecipeById(), handleUpdateRecipeById(), formatVNDateTime(), batchSchema (+16 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "api_batch.ts"
Cohesion: 0.16
Nodes (21): handleCancelBacthById(), handleDeleteBacthById(), handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateBatchById(), handleUpdateFeedbackBatchStep(), handleGetBatchSummaryByDateRange() (+13 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.24
Nodes (13): zod, handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), sendError(), zod@^4.0.5 (+5 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.31
Nodes (11): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), router, createNewSupplier(), deleteSupplierById() (+3 more)

### Community 19 - "tfidfService.ts"
Cohesion: 0.28
Nodes (8): vietnamese-stopwords, vietnamese-stopwords@^0.0.2, tokenizeDocument(), Document, removeDiacritics(), stopwords, tokenize(), tokenize_category()

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "DashboardBatchManager.tsx"
Cohesion: 0.26
Nodes (12): CardAction(), ChartLegendContent(), ChartTooltipContent(), getPayloadConfigFromPayload(), useChart(), TableCaption(), chartConfig, DashboardBatchManager() (+4 more)

### Community 22 - "Quy trình phát triển — Brewing Manager"
Cohesion: 0.10
Nodes (19): TemperatureLog, Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm trừ 2.4 (nhánh `refactor/cleanup`), Giai đoạn 3 — Kiểm thử tự động 🟠 ✅ Đã làm (nhánh `test/automated-tests`), Giai đoạn 4 — Nâng cấp trải nghiệm 🟢, Kế hoạch dọn dẹp và nâng cấp, Thứ tự đề xuất, 1. Cài đặt lần đầu, 2. Chạy hằng ngày (+11 more)

### Community 23 - "CRUD_API_Batch.tsx"
Cohesion: 0.14
Nodes (14): handleCancelIngredientAPI(), handleOpenFeedbackModal(), handleUpdateBatchByIdAPI(), handleUpdateFeedBackBatchSteps(), BatchIngredient, BatchInput, BatchStepFeedBack, BatchUpdate (+6 more)

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "express"
Cohesion: 0.09
Nodes (31): Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`), Server (`server/`) — Express 5 + Prisma + PostgreSQL, jsonwebtoken, app, PUBLIC_ROUTES, handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers() (+23 more)

### Community 26 - "NavUser.tsx"
Cohesion: 0.14
Nodes (19): NavUser(), handleGetUserByIdAPI(), Avatar(), AvatarFallback(), DropdownMenuCheckboxItem(), DropdownMenuGroup(), DropdownMenuItem(), DropdownMenuLabel() (+11 more)

### Community 27 - "db.mjs"
Cohesion: 0.18
Nodes (6): embedded-postgres, embedded-postgres@17.12.0-beta.19, dataDir, pg, port, serverDir

### Community 28 - "CRUD_API_User.tsx"
Cohesion: 0.25
Nodes (7): handleUpdateUserById(), handleDeteleUserById(), deleteUserByIdAPI(), Role, ADMIN, SUPER_ADMIN, updateUserByIdAPI()

### Community 30 - "Ingredient"
Cohesion: 0.24
Nodes (11): Props, Props, Props, Props, Props, Props, Props, RecipeIngredient (+3 more)

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.10
Nodes (35): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+27 more)

### Community 32 - "AddNewRecipeModal.tsx"
Cohesion: 0.16
Nodes (28): checkUser(), Select(), SelectContent(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+20 more)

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
Nodes (13): api, Props, handleDeleteBeerProductById(), handleUpdateProductByIdAPI(), handleCreateTypeAPI(), handleDeleteTypeAPI(), ActivityLog, ImportIngredient (+5 more)

### Community 37 - "cn"
Cohesion: 0.13
Nodes (26): AvatarImage(), Calendar(), CalendarDayButton(), SelectLabel(), SelectSeparator(), SidebarContext, SidebarGroup(), SidebarGroupAction() (+18 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, e2e, lint, preview, typecheck

### Community 40 - "AppSidebar.tsx"
Cohesion: 0.27
Nodes (12): AppSidebar(), SidebarItem(), Collapsible(), CollapsibleContent(), CollapsibleTrigger(), DropdownMenu(), DropdownMenuContent(), SidebarContent() (+4 more)

### Community 41 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, db:generate, db:migrate, db:migrate:dev, db:reset, db:seed, db:setup (+7 more)

### Community 47 - "react"
Cohesion: 0.14
Nodes (37): Input(), Table(), TableBody(), TableCell(), TableHead(), TableHeader(), TableRow(), ActivityLogManager() (+29 more)

### Community 48 - "Brewing Manager — hướng dẫn cho Claude"
Cohesion: 0.40
Nodes (4): Brewing Manager — hướng dẫn cho Claude, graphify, Local tooling (this repo), Quy trình bắt buộc

### Community 50 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 51 - "tests/helpers.ts"
Cohesion: 0.33
Nodes (10): vitest, vitest@^4.1.12, api(), createUser(), loginAs(), resetDb(), auth(), createIngredient() (+2 more)

### Community 53 - "CRUD_API_Recipe.tsx"
Cohesion: 0.21
Nodes (10): handleGetTotalRecipesRecentlyUpdatedAPI(), handleDeleteRecipeByIdAPI(), UserInfo, deleteRecipeByIdAPI(), Recipe, RecipeIngredientInput, RecipeIngredientUpdate, RecipeInput (+2 more)

### Community 54 - "utils.ts"
Cohesion: 0.17
Nodes (6): SidebarItemProps, Badge(), badgeVariants, PopoverContent(), class-variance-authority, @radix-ui/react-slot

### Community 57 - "IngredientManager"
Cohesion: 0.17
Nodes (12): IngredientManager(), handleGetAllIngredientsAPI(), handleGetIngredientByIdAPI(), handlePaginationAPI(), handleSearchIngredientAPI(), handleSelectIngredientToImport(), handleGetIngredientByIdAPI(), handleGetAllIngredientsAPI() (+4 more)

### Community 58 - "CRUD_API_Ingredient.tsx"
Cohesion: 0.11
Nodes (16): clearForm(), handleCreateIngredientAPI(), handleGetAllSuppliersAPI(), handleGetAllSuppliersAPI(), handleUpdateIngredientByIdAPI(), Props, handleGetAllSuppliersAPI(), handleGetSupplierByIdAPI() (+8 more)

### Community 59 - "tfidfService.ts"
Cohesion: 0.38
Nodes (8): handleGetAllBatches(), searchBatch(), searchIngredient(), searchRecipe(), router, getAllBatches(), getAllRecipes(), computeTfIdf()

### Community 60 - "renderNewBatchEmail.tsx"
Cohesion: 0.22
Nodes (9): BatchIngredient, BatchStep, FullBatch, renderNewBatchEmail(), clearForm(), handleCreateBatchAPI(), minutesToOtherTimes(), createBatchAPI() (+1 more)

### Community 61 - "sheet.tsx"
Cohesion: 0.26
Nodes (9): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+1 more)

### Community 62 - "e2e/helpers.ts"
Cohesion: 0.31
Nodes (6): login(), PASSWORD, USERNAME, watchErrors(), PAGES, @playwright/test

### Community 63 - "api_temperature.ts"
Cohesion: 0.38
Nodes (7): getLastestTempFromESP32(), getTempFromESP32(), handleGetAllTemps(), handlePostTempFromESP32(), router, getAllTemps(), postTempFromESP32()

### Community 64 - "SidebarMenuButton"
Cohesion: 0.43
Nodes (6): SidebarMenuButton(), sidebarMenuButtonVariants, Tooltip(), TooltipContent(), TooltipProvider(), TooltipTrigger()

### Community 65 - "BeerProductStatusUI"
Cohesion: 0.33
Nodes (6): BeerProductStatusUI, available, expired, exported, faulty, reserved

### Community 66 - "statistic_ingredient_controller.ts"
Cohesion: 0.60
Nodes (4): handleGetIngredientStockStatus(), handleGetTotalIngredients(), getIngredientStockStatus(), getTotalIngredients()

## Knowledge Gaps
- **12 isolated node(s):** `available`, `exported`, `faulty`, `expired`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 295 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Kế hoạch dọn dẹp và nâng cấp` connect `Quy trình phát triển — Brewing Manager` to `express`?**
  _High betweenness centrality (0.310) - this node is a cross-community bridge._
- **What connects `available`, `exported`, `faulty` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.09285100901674538 - nodes in this community are weakly interconnected._
- **Why does `TemperatureLog` connect `Quy trình phát triển — Brewing Manager` to `DashboardBatchManager.tsx`, `api.ts`?**
  _High betweenness centrality (0.310) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.047872340425531915 - nodes in this community are weakly interconnected._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06134371957156767 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._