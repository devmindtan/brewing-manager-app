# Graph Report - brewing-manager-app  (2027-01-01)

## Corpus Check
- 180 files · ~56,128 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .toml 1, .prisma 1)

## Summary
- 1192 nodes · 4005 edges · 72 communities (49 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ccb151a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- pagination_API.tsx
- NavUser.tsx
- DashboardBatchManager.tsx
- index.ts
- @prisma/client
- dependencies
- server/package.json
- controllers/pagination.ts
- api_beer_product.ts
- devDependencies
- CRUD_API_BeerProduct.tsx
- client/package.json
- search_IF-IDF.ts
- CRUD_ingredient.ts
- compilerOptions
- CRUD_batch.ts
- CRUD_product.ts
- CRUD_supplier.ts
- dependencies
- components.json
- CRUD_user.ts
- api_user.ts
- CRUD_API_Batch.tsx
- compilerOptions
- test_api.ts
- CRUD_API_Supplier.tsx
- statistic_batch_report.ts
- express
- CRUD_API_Ingredient.tsx
- Ingredient
- 20250807075645_init/migration.sql
- renderNewBatchEmail.tsx
- statistic_recipe_controller.ts
- compilerOptions
- vite.config.ts
- statistic_ingredient_controller.ts
- sidebar.tsx
- client/tsconfig.json
- scripts
- ref_axios
- scripts
- sonner.tsx
- Props
- React + TypeScript + Vite
- Props
- Props
- cn
- CLAUDE.md
- .claude/CLAUDE.md
- @radix-ui/react-alert-dialog
- CRUD_API_Recipe.tsx
- CRUD_API_User.tsx
- AppSidebar.tsx
- tailwindcss@^4.1.11
- vercel.json
- sheet.tsx
- CRUD_API_type.tsx
- search_API.tsx
- CountdownTimer
- SidebarContextProps
- tailwindcss-animate
- mammoth@^1.9.1
- @radix-ui/react-label
- @radix-ui/react-popover
- @radix-ui/react-separator
- react-day-picker
- turndown@^7.2.0

## God Nodes (most connected - your core abstractions)
1. `cn()` - 116 edges
2. `Button()` - 83 edges
3. `Separator()` - 80 edges
4. `react` - 69 edges
5. `DialogContent()` - 62 edges
6. `DialogHeader()` - 60 edges
7. `DialogFooter()` - 60 edges
8. `DialogTitle()` - 60 edges
9. `Dialog()` - 59 edges
10. `Input()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `BatchIngredient` --references--> `Ingredient`  [EXTRACTED]
  client/src/components/SendMail/renderNewBatchEmail.tsx → client/src/services/CRUD/CRUD_API_Ingredient.tsx
- `DropdownMenuCheckboxItem()` --calls--> `cn()`  [EXTRACTED]
  client/src/components/ui/dropdown-menu.tsx → client/src/lib/utils.ts
- `DropdownMenuRadioItem()` --calls--> `cn()`  [EXTRACTED]
  client/src/components/ui/dropdown-menu.tsx → client/src/lib/utils.ts
- `DropdownMenuShortcut()` --calls--> `cn()`  [EXTRACTED]
  client/src/components/ui/dropdown-menu.tsx → client/src/lib/utils.ts
- `DropdownMenuSubTrigger()` --calls--> `cn()`  [EXTRACTED]
  client/src/components/ui/dropdown-menu.tsx → client/src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (72 total, 23 thin omitted)

### Community 0 - "Button"
Cohesion: 0.11
Nodes (103): checkUser(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+95 more)

### Community 1 - "pagination_API.tsx"
Cohesion: 0.22
Nodes (8): handlePaginationAPI(), handlePaginationAPI(), handlePaginationAPI(), handlePaginationAPI(), paginationActivityLogAPI(), paginationBatchAPI(), paginationIngredientAPI(), paginationRecipeAPI()

### Community 2 - "NavUser.tsx"
Cohesion: 0.12
Nodes (23): NavUser(), handleGetUserByIdAPI(), Avatar(), AvatarFallback(), AvatarImage(), DropdownMenu(), DropdownMenuCheckboxItem(), DropdownMenuContent() (+15 more)

### Community 3 - "DashboardBatchManager.tsx"
Cohesion: 0.06
Nodes (73): jwt-decode@^4.0.0, App(), RedirectIfAuthenticated(), JwtUserPayload, redirectToLogin(), RequireAuth(), SuperAdminRoute(), Card() (+65 more)

### Community 4 - "index.ts"
Cohesion: 0.13
Nodes (25): app, cancelBatchByIdController, createBatchController, deleteBatchByIdController, getAllBatchesController, getAllCompletedBatchesController, getBatchByIdController, getBatchStepByIdController (+17 more)

### Community 5 - "@prisma/client"
Cohesion: 0.10
Nodes (26): @prisma/client, handleImportIngredientById(), handleCreateRecipe(), handleDeleteRecipeById(), handleGetRecipeById(), handleUpdateRecipeById(), ingredientImportSchema, importIngredient() (+18 more)

### Community 6 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, clsx@^2.1.1, date-fns@^4.1.0, lucide-react@^0.525.0, marked@^16.1.1, @radix-ui/react-collapsible@^1.1.11, @radix-ui/react-dialog@^1.1.14, @radix-ui/react-select@^2.2.5 (+19 more)

### Community 7 - "server/package.json"
Cohesion: 0.09
Nodes (28): nodemon, prisma, ts-node, @types/cors, @types/express, @types/jsonwebtoken, @types/nodemailer, author (+20 more)

### Community 8 - "controllers/pagination.ts"
Cohesion: 0.14
Nodes (20): date-fns-tz, handleGetActivityLogById(), handleGetAllActivityLogs(), handlePaginationActivityLog(), handlePaginationBatch(), handlePaginationIngredient(), handlePaginationRecipe(), date-fns-tz@^3.2.0 (+12 more)

### Community 9 - "api_beer_product.ts"
Cohesion: 0.13
Nodes (22): handleCreateNewBeerProduct(), handleDeleteBeerProductById(), handleGetAllBeerProducts(), handleGetBeerProductById(), handleUpdateBeerProductById(), handleGetTotalBeerProducts(), beerProductSchema, createNewBeerProduct() (+14 more)

### Community 10 - "devDependencies"
Cohesion: 0.09
Nodes (25): devDependencies, eslint@^9.30.1, @eslint/js@^9.30.1, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.3.0, tw-animate-css@^1.3.5, @types/node@^24.0.15 (+17 more)

### Community 11 - "CRUD_API_BeerProduct.tsx"
Cohesion: 0.07
Nodes (27): clearForm(), handleCreateBeerProductAPI(), handleDeleteBeerProductById(), Props, handleGetAllBeerProductsAPI(), handleGetBeerProductByIdAPI(), Props, handleUpdateBeerProductByIdAPI() (+19 more)

### Community 12 - "client/package.json"
Cohesion: 0.11
Nodes (18): axios@^1.10.0, class-variance-authority@^0.7.1, @radix-ui/react-avatar@^1.1.10, @radix-ui/react-dropdown-menu@^2.1.15, @radix-ui/react-slot@^1.2.3, react-bootstrap@^2.10.10, react-dom@^19.1.0, axios (+10 more)

### Community 13 - "search_IF-IDF.ts"
Cohesion: 0.16
Nodes (17): handleGetAllBatches(), handleGetAllRecipes(), searchBatch(), searchRecipe(), getAllBatches(), getAllRecipes(), router, searchBatchController (+9 more)

### Community 14 - "CRUD_ingredient.ts"
Cohesion: 0.09
Nodes (36): handleCreateIngredient(), handleCreateNewCost(), handleDeleteIngredientById(), handleGetAllIngredientById(), handleGetAllIngredients(), handleUpdateIngredientById(), handleCreateType(), handleDeleteType() (+28 more)

### Community 15 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, baseUrl, exactOptionalPropertyTypes, jsx, lib, module, moduleDetection (+13 more)

### Community 16 - "CRUD_batch.ts"
Cohesion: 0.14
Nodes (24): zod, handleCancelBacthById(), handleCreateBatch(), handleDeleteBacthById(), handleGetAllCompletedBatches(), handleGetBatchById(), handleGetBatchStepById(), handleUpdateBatchById() (+16 more)

### Community 17 - "CRUD_product.ts"
Cohesion: 0.17
Nodes (18): handleCreateNewProduct(), handleDeleteProductById(), handleGetAllProducts(), handleGetProductById(), handleUpdateProductById(), productSchema, createNewProduct(), deleteProductById() (+10 more)

### Community 18 - "CRUD_supplier.ts"
Cohesion: 0.17
Nodes (18): handleCreateNewSupplier(), handleDeleteSupplierById(), handleGetAllSuppliers(), handleGetSupplierById(), handleUpdateSupplierById(), supplierSchema, createNewSupplier(), deleteSupplierById() (+10 more)

### Community 19 - "dependencies"
Cohesion: 0.11
Nodes (19): bcryptjs, body-parser, cors, jsonwebtoken, nodemailer, vietnamese-stopwords, dependencies, axios@^1.10.0 (+11 more)

### Community 20 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 21 - "CRUD_user.ts"
Cohesion: 0.19
Nodes (16): handleCreateNewUser(), handleDeleteUserById(), handleGetAllUsers(), handleGetUserById(), handleUpdateUserById(), handleUserLogin(), userSchema, createNewUser() (+8 more)

### Community 22 - "api_user.ts"
Cohesion: 0.14
Nodes (13): prisma, verifySuperAdmin(), AuthenticatedRequest, JwtUserPayload, prisma, verifyToken(), createNewUserController, deleteUserByIdController (+5 more)

### Community 23 - "CRUD_API_Batch.tsx"
Cohesion: 0.11
Nodes (19): handleCancelIngredientAPI(), handleGetAllBatchesAPI(), handleGetBatchesByIdAPI(), handleOpenFeedbackModal(), handleUpdateBatchByIdAPI(), handleUpdateFeedBackBatchSteps(), handleGetAllCompletedBatchesAPI(), BatchInput (+11 more)

### Community 24 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+6 more)

### Community 25 - "test_api.ts"
Cohesion: 0.21
Nodes (12): getLastestTempFromESP32(), getTempFromESP32(), handleGetAllTemps(), handlePostTempFromESP32(), getAllTemps(), postTempFromESP32(), prisma, getAllTempsController (+4 more)

### Community 26 - "CRUD_API_Supplier.tsx"
Cohesion: 0.12
Nodes (16): handleGetAllSuppliersAPI(), handleGetAllSuppliersAPI(), clearForm(), handleCreateSupplierAPI(), Props, handleDeleteSupplierAPI(), handleGetAllSuppliersAPI(), handleGetSupplierByIdAPI() (+8 more)

### Community 27 - "statistic_batch_report.ts"
Cohesion: 0.24
Nodes (10): handleGetBatchSummaryByDateRange(), handleGetTotalBatches(), handleGetTotalBatchesByTime(), analyzeBatchData(), BatchMonthSummary, BatchStat, getBatchSummaryByDateRange(), getTotalBaches() (+2 more)

### Community 28 - "express"
Cohesion: 0.29
Nodes (7): dotenv, express, handleSendAlertEmail(), dotenv@^17.2.0, router, sendAlertEmailService, sendAlertEmail()

### Community 29 - "CRUD_API_Ingredient.tsx"
Cohesion: 0.11
Nodes (16): clearForm(), handleCreateIngredientAPI(), handleDeleteIngredientAPI(), handleGetAllIngredientsAPI(), handleGetIngredientByIdAPI(), handleSelectIngredientToImport(), handleUpdateIngredientByIdAPI(), handleGetIngredientByIdAPI() (+8 more)

### Community 30 - "Ingredient"
Cohesion: 0.21
Nodes (12): Props, Props, Props, Props, Props, Props, Props, BatchIngredient (+4 more)

### Community 31 - "20250807075645_init/migration.sql"
Cohesion: 0.10
Nodes (35): "ActivityLog", "Batch", Batch_code_key, Batch_createdById_idx, Batch_recipeId_idx, "BatchIngredient", "BatchStep", BatchStep_batchId_idx (+27 more)

### Community 32 - "renderNewBatchEmail.tsx"
Cohesion: 0.14
Nodes (13): BatchIngredient, BatchStep, FullBatch, renderNewBatchEmail(), clearForm(), handleCreateBatchAPI(), Props, Props (+5 more)

### Community 33 - "statistic_recipe_controller.ts"
Cohesion: 0.39
Nodes (7): handleGetTop5RecipesMostUsed(), handleGetTop5RecipesRecentlyUpdated(), handleGetTotalRecipes(), getTop5RecipesMostUsed(), getTop5RecipesRecentlyUpdated(), getTotalRecipes(), prisma

### Community 34 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, esModuleInterop, module, outDir, rootDir, strict, target, include

### Community 35 - "vite.config.ts"
Cohesion: 0.25
Nodes (6): @tailwindcss/vite@^4.1.11, vite@^6.3.5, @vitejs/plugin-react@^4.6.0, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 36 - "statistic_ingredient_controller.ts"
Cohesion: 0.48
Nodes (5): handleGetIngredientStockStatus(), handleGetTotalIngredients(), getIngredientStockStatus(), getTotalIngredients(), prisma

### Community 37 - "sidebar.tsx"
Cohesion: 0.13
Nodes (23): SidebarContext, SidebarGroup(), SidebarGroupAction(), SidebarGroupContent(), SidebarInput(), SidebarInset(), SidebarMenuAction(), SidebarMenuBadge() (+15 more)

### Community 38 - "client/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 39 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 40 - "ref_axios"
Cohesion: 0.14
Nodes (9): Props, handleGetActivityLogByIdAPI(), handleImportIngredientAPI(), resetForm(), ActivityLog, getActivityLogByIdAPI(), ImportIngredient, importIngredientAPI() (+1 more)

### Community 41 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, test

### Community 47 - "cn"
Cohesion: 0.13
Nodes (16): SidebarItem(), SidebarItemProps, AlertDialogOverlay(), buttonVariants, Calendar(), CalendarDayButton(), DialogOverlay(), PopoverContent() (+8 more)

### Community 51 - "CRUD_API_Recipe.tsx"
Cohesion: 0.12
Nodes (17): handleGetAllRecipeAPI(), clearForm(), handleCreateRecipeAPI(), handleDeleteRecipeByIdAPI(), handleGetRecipeByIdAPI(), handleUpdateRecipeByIdAPI(), UserInfo, createRecipeAPI() (+9 more)

### Community 52 - "CRUD_API_User.tsx"
Cohesion: 0.12
Nodes (16): Props, clearForm(), handleCreateNewUserAPI(), Props, handleUpdateUserById(), Props, handleDeteleUserById(), handleGetAllUserAPI() (+8 more)

### Community 53 - "AppSidebar.tsx"
Cohesion: 0.26
Nodes (11): AppSidebar(), data, Collapsible(), CollapsibleContent(), CollapsibleTrigger(), SidebarContent(), SidebarFooter(), SidebarGroupLabel() (+3 more)

### Community 57 - "sheet.tsx"
Cohesion: 0.26
Nodes (9): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+1 more)

### Community 58 - "CRUD_API_type.tsx"
Cohesion: 0.25
Nodes (7): handleGetAllTypesAPI(), handleCreateTypeAPI(), handleDeleteTypeAPI(), handleGetAllTypesAPI(), createTypeAPI(), deleteTypeAPI(), getAllTypesAPI()

### Community 59 - "search_API.tsx"
Cohesion: 0.29
Nodes (6): handleSearchRecipeAPI(), handleSearchIngredientAPI(), handleSearchRecipeAPI(), searchBatchAPI(), searchIngredientAPI(), searchRecipeAPI()

## Knowledge Gaps
- **12 isolated node(s):** `available`, `exported`, `faulty`, `expired`, `reserved` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 233 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Button` to `NavUser.tsx`, `DashboardBatchManager.tsx`, `dependencies`, `client/package.json`, `sidebar.tsx`, `cn`, `sheet.tsx`, `CountdownTimer`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `available`, `exported`, `faulty` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10778443113772455 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `Button`, `NavUser.tsx`, `DashboardBatchManager.tsx`, `sidebar.tsx`, `AppSidebar.tsx`, `sheet.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `NavUser.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11612903225806452 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `index.ts`, `@prisma/client`, `server/package.json`, `controllers/pagination.ts`, `api_beer_product.ts`, `search_IF-IDF.ts`, `CRUD_ingredient.ts`, `CRUD_batch.ts`, `CRUD_product.ts`, `CRUD_supplier.ts`, `dependencies`, `CRUD_user.ts`, `api_user.ts`, `test_api.ts`, `statistic_batch_report.ts`, `statistic_recipe_controller.ts`, `statistic_ingredient_controller.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `DashboardBatchManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058419243986254296 - nodes in this community are weakly interconnected._