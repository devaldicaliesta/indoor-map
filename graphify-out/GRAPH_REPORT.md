# Graph Report - indoor-map  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10920 nodes · 35616 edges · 359 communities (272 shown, 87 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 530 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f24cc4ca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52
- Community 53
- Community 54
- Community 55
- Community 56
- Community 57
- Community 58
- Community 59
- Community 60
- Community 61
- Community 62
- Community 63
- Community 64
- Community 65
- Community 66
- Community 67
- Community 68
- Community 69
- Community 70
- Community 71
- Community 72
- Community 73
- Community 74
- Community 75
- Community 76
- Community 77
- Community 78
- Community 79
- Community 80
- Community 81
- Community 82
- Community 83
- Community 84
- Community 85
- Community 86
- Community 87
- Community 88
- Community 89
- Community 90
- Community 91
- Community 92
- Community 93
- Community 94
- Community 95
- Community 96
- Community 97
- Community 98
- Community 99
- Community 100
- Community 101
- Community 102
- Community 103
- Community 104
- Community 105
- Community 106
- Community 107
- Community 108
- Community 109
- Community 110
- Community 111
- Community 112
- Community 113
- Community 114
- Community 115
- Community 116
- Community 117
- Community 118
- Community 119
- Community 120
- Community 121
- Community 122
- Community 123
- Community 124
- Community 125
- Community 126
- Community 127
- Community 128
- Community 129
- Community 130
- Community 131
- Community 132
- Community 133
- Community 134
- Community 135
- Community 136
- Community 137
- Community 138
- Community 139
- Community 140
- Community 141
- Community 142
- Community 143
- Community 144
- Community 145
- Community 146
- Community 147
- Community 148
- Community 149
- Community 150
- Community 151
- Community 152
- Community 153
- Community 154
- Community 155
- Community 156
- Community 157
- Community 158
- Community 159
- Community 160
- Community 161
- Community 162
- Community 163
- Community 164
- Community 165
- Community 166
- Community 167
- Community 168
- Community 169
- Community 170
- Community 171
- Community 172
- Community 173
- Community 174
- Community 175
- Community 176
- Community 177
- Community 178
- Community 179
- Community 180
- Community 181
- Community 182
- Community 183
- Community 184
- Community 185
- Community 186
- Community 187
- Community 188
- Community 189
- Community 190
- Community 191
- Community 192
- Community 193
- Community 194
- Community 195
- Community 196
- Community 197
- Community 198
- Community 199
- Community 200
- Community 201
- Community 202
- Community 203
- Community 204
- Community 205
- Community 206
- Community 207
- Community 208
- Community 209
- Community 210
- Community 211
- Community 212
- Community 213
- Community 214
- Community 215
- Community 216
- Community 217
- Community 218
- Community 219
- Community 220
- Community 221
- Community 222
- Community 223
- Community 224
- Community 225
- Community 226
- Community 227
- Community 228
- Community 229
- Community 230
- Community 231
- Community 232
- Community 233
- Community 234
- Community 235
- Community 236
- Community 237
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 244
- Community 245
- Community 246
- Community 247
- Community 248
- Community 249
- Community 250
- Community 251
- Community 252
- Community 253
- Community 254
- Community 255
- Community 256
- Community 257
- Community 258
- Community 259
- Community 260
- Community 261
- Community 262
- Community 263
- Community 264
- Community 265
- Community 266
- Community 267
- Community 268
- Community 269
- Community 270
- Community 271
- Community 272
- Community 273
- Community 274
- Community 275
- Community 276
- Community 278
- Community 279
- Community 280
- Community 281
- Community 282
- Community 283
- Community 284
- Community 285
- Community 286
- Community 287
- Community 288
- Community 290
- Community 291
- Community 292
- Community 293
- Community 294
- Community 295
- Community 296
- Community 297
- Community 300
- Community 316

## God Nodes (most connected - your core abstractions)
1. `Button()` - 390 edges
2. `VenueId` - 285 edges
3. `cn()` - 157 edges
4. `Input()` - 157 edges
5. `test` - 144 edges
6. `createRepositories()` - 126 edges
7. `FormNotice()` - 125 edges
8. `toDataError()` - 122 edges
9. `DialogHeader()` - 116 edges
10. `DialogTitle()` - 116 edges

## Surprising Connections (you probably didn't know these)
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `choose()` --indirect_call--> `locations()`  [INFERRED]
  apps/admin/src/features/import/import-dialog.tsx → tests/perf/src/large-venue.ts

## Import Cycles
- None detected.

## Communities (359 total, 87 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (52): EventSave, FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, TestVenue, unitSquare(), AdminShell (+44 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (120): saveJson(), download(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+112 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (149): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), currentProfileKey, useCurrentProfile(), inVenueTime() (+141 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (145): ContrastTable(), AccessGroupDialog(), DeleteAccessGroupDialog(), Open, MembersDialog(), accessGroupsKey(), membersKey(), useAccessGroupCandidates() (+137 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (127): submit(), distanceM(), haversineM(), EdgeHours, SnapshotConnectorKind, SnapshotGraph, SnapshotPosition, ARC_ACCESSIBLE (+119 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (105): Choice(), ColorField(), isColorValue(), Field(), aliasesKey(), AliasField(), PROBLEM_MESSAGES, useAliasDraft() (+97 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (61): ACCOUNTS, env, envFile, LoginPage, appServers, args, CI, projectArgs (+53 more)

### Community 7 - "Community 7"
Cohesion: 0.02
Nodes (72): VenueSelection, useTypeChoice(), change(), lostOnChange(), Json, CategoriesRepository, FeaturesRepository, BulkEditRow (+64 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (97): app.check_edge_same_floor(), app.check_unit_single_location(), app.log_event(), app.on_venue_created(), app.release_units_on_permanent_close(), app.touch_updated_at(), app.user_role(), audit_events_occurred_idx (+89 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (117): domainGraph(), filesIn(), functionsDir, root, specifiers(), DEV_KEY, newDb(), signedLicense() (+109 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (115): UnitLocation(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, PlanTable(), RESULT_FILTER, Summary() (+107 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (105): BrandGallery(), COLUMNS, DataTableGallery(), date, DEMO_STATES, DemoState, FILTERS, FLOORS (+97 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (113): InsertedVenue, hasOpeningHours(), OpeningHours, Graph, mergeById(), restrictedTo(), splitRestricted(), usedNodes() (+105 more)

### Community 13 - "Community 13"
Cohesion: 0.03
Nodes (100): iconSpecs(), LABEL_FONT, LATIN, LATIN_EXT, categoryIconSpecs(), facilityIconSpecs(), disableInteractions(), MinimapCanvas() (+92 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (46): page, RFC-6238, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId(), DEV_KEY (+38 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (64): CONTEXT, VENUES, ADDRESS, Collection, VENUES, AIRLINES, airportVenue(), FOOD (+56 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (88): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+80 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (85): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+77 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (74): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+66 more)

### Community 19 - "Community 19"
Cohesion: 0.03
Nodes (80): at(), gzipBytes(), largeVenue(), ring(), INFO_POINT_ZOOM, infoPointSnapshot(), LABEL_PRIORITY, PREVIEW_READY (+72 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (68): Tables, TablesUpdate, CODE_RULES, CodeRule, DataError, DataErrorKind, DEFAULT_MESSAGES, HTTP_RULES (+60 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (74): EntityIcon(), ListRow(), LocationStatus(), locationKindText(), locationSubtitle(), placeText(), SAFETY, SafetyList() (+66 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (68): createAuthRepository(), signOut(), createRepositories(), toDataError(), fromFunctionError(), fetchAllPages(), listPage(), PAGE_SIZE (+60 more)

### Community 24 - "Community 24"
Cohesion: 0.03
Nodes (59): NON_RETRYABLE, queryClient, FormState, Page, PageQuery, ActorRow, asRecord(), AuditFilters (+51 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (75): FacilityIconPreview(), FILTERS, Open, iconSource(), facilityTypesKey(), useFacilityTypes(), useRemoveFacilityType(), useSaveFacilityType() (+67 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (76): floorLabel(), impactText(), offsetMs(), targetLabel(), places, zoneParts(), flushEditor(), useClosureMutations() (+68 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (57): Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, EDIT_COLORS, createFeatureEditor() (+49 more)

### Community 28 - "Community 28"
Cohesion: 0.03
Nodes (52): Fixtures, PublishedVenue, globalSetup(), Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, createVariedVenues() (+44 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (65): data, ClosureDialog(), useClosureDialog, Editor(), footprintCenter(), useActivePlan(), useFloorSelection(), useStepFloor() (+57 more)

### Community 30 - "Community 30"
Cohesion: 0.04
Nodes (52): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, public.search_audit_events() (+44 more)

### Community 31 - "Community 31"
Cohesion: 0.03
Nodes (81): fflate@^0.8.3, react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog: (+73 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (59): closureTargetAt(), interceptCanvasClick(), PlanBackground, ScanConfidenceLevel, Corners, attributed, Basemap, BASEMAP_LAYER_ID (+51 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (58): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+50 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (65): boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS, stickersPdf() (+57 more)

### Community 35 - "Community 35"
Cohesion: 0.04
Nodes (47): BlockEntry, createVendorClientsRepository(), functionError(), Functions, LicenseRow, NewVendorClient, NewVendorInstallation, readLicenseFile() (+39 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (60): GraphLayer(), GraphStatus, graphViews(), neighbourPositions(), NO_STATUS, NODE_ROLE_LABELS, NavNodeRole, LngLat (+52 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (53): public.audit_events, public.system_settings, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.publish_abort(), public.delete_connector(), public.public_visitor_url(), public.take_over_edit_lock() (+45 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (56): useAuthSync(), RequireAuth(), initialAuthRedirectHash, AuthLayout(), ACTIVITY_EVENTS, markActivity(), LoginPage(), submit() (+48 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (58): placeText(), UNIT_STATUS_TEXT, takenMessage(), UnitLinks(), add(), addTyped(), onKeyDown(), UnitSelection (+50 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (49): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+41 more)

### Community 41 - "Community 41"
Cohesion: 0.12
Nodes (51): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+43 more)

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 43 - "Community 43"
Cohesion: 0.05
Nodes (38): DataClientConfig, AnalyticsConfig, AnalyticsRepository, DISABLED, ClosurePageFilters, ClosureRow, ClosuresRepository, createClosuresRepository() (+30 more)

### Community 44 - "Community 44"
Cohesion: 0.05
Nodes (64): dependencies, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog:, react-dom@catalog:, react-router@catalog: (+56 more)

### Community 45 - "Community 45"
Cohesion: 0.05
Nodes (45): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+37 more)

### Community 46 - "Community 46"
Cohesion: 0.05
Nodes (43): floors, gu, options, radiology, square, toilet, venueId, BuildingRow (+35 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (47): PanelMessage(), NON_RETRYABLE, queryClient, nextStep(), PrivateGate(), PrivateNoAccess(), PrivateReason, PrivateSignIn() (+39 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (54): roomGeometry(), areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES (+46 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (50): AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe(), SidebarState, useSidebar, OnboardingTour() (+42 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (48): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+40 more)

### Community 51 - "Community 51"
Cohesion: 0.05
Nodes (53): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+45 more)

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (36): licenses_one_current, public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), public.license_checkin_claim() (+28 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (51): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings() (+43 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (37): useVenueGraph(), NONE, NOTHING_CLOSED, otherFloors(), useGraphStatus(), instructionTemplatesKey(), useInfoPoints(), useInstructionTemplates() (+29 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (41): ROLE_LABELS, passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), BASEMAP_MESSAGES (+33 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (41): content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence(), unsubscribeUrl() (+33 more)

### Community 57 - "Community 57"
Cohesion: 0.06
Nodes (41): featurePosition(), endPlace(), endTarget(), featureAt(), SharedState, sharedState(), shareLink(), facility (+33 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (44): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), InviteInput, inviteScope(), Role, ROLES (+36 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (39): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+31 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (31): MODULE_NAV, MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS (+23 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (38): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+30 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (38): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+30 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 66 - "Community 66"
Cohesion: 0.13
Nodes (39): FacilityDetail(), Missing(), UnitDetail(), RouteAction(), OriginChooser(), OriginRow(), OriginTapHint(), useOriginName() (+31 more)

### Community 67 - "Community 67"
Cohesion: 0.07
Nodes (37): CategoryRow, createCategoriesRepository(), removeFile(), saveError(), uploadIcon(), isUpload(), checkIconPng(), createFacilityTypesRepository() (+29 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (38): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+30 more)

### Community 70 - "Community 70"
Cohesion: 0.04
Nodes (30): diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP, repoRoot (+22 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (43): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+35 more)

### Community 72 - "Community 72"
Cohesion: 0.05
Nodes (45): @indoor/data@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/data@workspace:* (+37 more)

### Community 73 - "Community 73"
Cohesion: 0.05
Nodes (46): @types/react@catalog:, @types/react, @types/react@catalog:, @types/react@catalog:, @types/react@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog: (+38 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (37): drawKindLabel(), drawKindValue(), KindPicker(), choose(), createForUnit(), graphSaveQueue(), pickFacilityTypeId(), PropertiesPatch (+29 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (29): Providers(), rootElement, router, App(), Gate, gateKey, readGate(), AuthShell() (+21 more)

### Community 76 - "Community 76"
Cohesion: 0.08
Nodes (28): EditorTourButton(), EditorPatch, EditorState, EMPTY_GRAPH, GRAPH_SHOWN, GRAPH_TOOLS, IDLE, isEmpty() (+20 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (39): RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_RESTRICTED, NO_STOPS (+31 more)

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (32): FieldValue(), LocationProfile(), Places(), formatDate(), clock(), DAY_KEYS, OpenStatus(), useMinute() (+24 more)

### Community 79 - "Community 79"
Cohesion: 0.04
Nodes (44): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+36 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (31): ListTab, EntranceField(), EntranceState, IDLE, useEntranceStore, EntrancesPanel(), suggest(), FeatureButton() (+23 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (38): ApiKeysPanel(), CreateApiKeyDialog(), reset(), submit(), DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES (+30 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (19): SheetSnap, createExploreStore(), ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+11 more)

### Community 83 - "Community 83"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (15): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES (+7 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (33): fileSlug(), saveBlob(), exportMap(), submit(), describeSkipped(), ExportRequest, ExportResult, useExportMap() (+25 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (33): geometryOf(), RouteLayer(), FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion(), ahead() (+25 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (35): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+27 more)

### Community 88 - "Community 88"
Cohesion: 0.05
Nodes (40): @playwright/test@catalog:, @playwright/test, marked, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, marked@catalog: (+32 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (35): clearActivity(), readLastActivity(), useIdleSignOut(), check(), onActivity(), ACTIVITY_EVENTS, markActivity(), readLastActivity() (+27 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (33): data, NONE, useRestrictedGraphs(), EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge() (+25 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (35): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+27 more)

### Community 92 - "Community 92"
Cohesion: 0.10
Nodes (35): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours() (+27 more)

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (35): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+27 more)

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (37): @types/node, typescript, typescript@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog: (+29 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (19): createAnalyticsRepository(), createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), InfoPointsRepository (+11 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (23): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+15 more)

### Community 98 - "Community 98"
Cohesion: 0.08
Nodes (26): ScanState, LineString, LineStringSchema, PolygonSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners (+18 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (27): VenueSpec, fieldKeyFromLabel(), PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital (+19 more)

### Community 101 - "Community 101"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 102 - "Community 102"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 103 - "Community 103"
Cohesion: 0.12
Nodes (30): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+22 more)

### Community 104 - "Community 104"
Cohesion: 0.13
Nodes (28): allHelpSlugs(), articles, HelpArticle, helpArticle(), helpContents(), sources, GLOSSARY, GlossaryTerm (+20 more)

### Community 105 - "Community 105"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 106 - "Community 106"
Cohesion: 0.10
Nodes (29): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+21 more)

### Community 107 - "Community 107"
Cohesion: 0.10
Nodes (29): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, cert_json(), clean(), disk_json(), disks_json() (+21 more)

### Community 108 - "Community 108"
Cohesion: 0.12
Nodes (27): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+19 more)

### Community 109 - "Community 109"
Cohesion: 0.09
Nodes (16): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (30): ActivationRequest, isoDay(), licenseKeyIssueRequest(), onPremTrialRefusal(), checkCheckinRequest(), CheckinCheck, CheckinRequest, checkNewRelease() (+22 more)

### Community 111 - "Community 111"
Cohesion: 0.18
Nodes (26): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+18 more)

### Community 112 - "Community 112"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 113 - "Community 113"
Cohesion: 0.15
Nodes (30): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+22 more)

### Community 114 - "Community 114"
Cohesion: 0.11
Nodes (13): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+5 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (23): ENTRIES, Entry, HAYSTACKS, info(), isPictogramKey(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.08
Nodes (22): ClosedElements, closedElements(), ClosedElementsOptions, ClosureFeature, featureNodeIds(), polygonsOf(), ClosureImpact, closureImpact() (+14 more)

### Community 118 - "Community 118"
Cohesion: 0.13
Nodes (25): submit(), toggle(), hasModulePermission(), MODULE_ROLES, modulesBeyondRole(), normalizeModulePermissions(), PermissionHolder, ACTION_MODULE (+17 more)

### Community 119 - "Community 119"
Cohesion: 0.11
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 120 - "Community 120"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 121 - "Community 121"
Cohesion: 0.10
Nodes (16): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, checkedName(), createAccessGroupsRepository(), mine(), mapRow() (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.11
Nodes (24): changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formDraft(), formFloorIds(), FormPlace, initialForm() (+16 more)

### Community 123 - "Community 123"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 124 - "Community 124"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 125 - "Community 125"
Cohesion: 0.12
Nodes (23): parseModelRef(), three@catalog:, createModelsLayer(), rebuild(), report(), placeModels(), libraryModel(), loadThreeLayer() (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (21): FEATURE_KIND_LABELS, OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, CommitInput(), FacilityFields(), hasHeight(), HeightField(), MESSAGES (+13 more)

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (25): commit(), EventCard(), pick(), emptyInput(), EventDialog(), EventForm(), changeRepeat(), chooseImage() (+17 more)

### Community 129 - "Community 129"
Cohesion: 0.08
Nodes (27): @biomejs/biome, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, vitest@catalog:, exports, ./export (+19 more)

### Community 130 - "Community 130"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 131 - "Community 131"
Cohesion: 0.10
Nodes (18): areaM2(), polygonAreaM2(), ringAreaM2(), LinearRingSchema, MultiPolygon, MultiPolygonSchema, Point, PointSchema (+10 more)

### Community 132 - "Community 132"
Cohesion: 0.14
Nodes (25): addYear(), EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES, EventInputErrors (+17 more)

### Community 133 - "Community 133"
Cohesion: 0.22
Nodes (22): along(), anchored(), cross(), crossing(), distance(), EMPTY_PATCH, GraphChange, lerp() (+14 more)

### Community 134 - "Community 134"
Cohesion: 0.10
Nodes (16): public.publications, publications_one_active, public.publish_begin(), public.publish_commit(), public.publish_begin(), public.acquire_edit_lock(), public.publish_abort(), public.publish_begin() (+8 more)

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 136 - "Community 136"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (18): ClosurePlaces, ConnectorDialogState, editorQueues(), infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), OriginPointDraft, originPointsKey() (+10 more)

### Community 138 - "Community 138"
Cohesion: 0.15
Nodes (21): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS (+13 more)

### Community 139 - "Community 139"
Cohesion: 0.12
Nodes (22): capture(), expected(), shot(), expected(), newDb(), NO_FILTERS, signIn(), CategoryKey (+14 more)

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (20): DisplaySettingsRepository, DisplaySettingsRow, mapDisplaySettingsRow(), toDisplaySettingsUpdate(), row, Branding, CameraView, CameraViewSchema (+12 more)

### Community 141 - "Community 141"
Cohesion: 0.11
Nodes (24): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+16 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 143 - "Community 143"
Cohesion: 0.17
Nodes (20): main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document(), escapeHtml() (+12 more)

### Community 144 - "Community 144"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 145 - "Community 145"
Cohesion: 0.17
Nodes (18): colorNotes(), channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI (+10 more)

### Community 146 - "Community 146"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 147 - "Community 147"
Cohesion: 0.16
Nodes (17): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+9 more)

### Community 148 - "Community 148"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (17): public.info_points, app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota, app.log_info_point() (+9 more)

### Community 150 - "Community 150"
Cohesion: 0.13
Nodes (20): filter(), Stat(), Summary(), BlockValueCheck, LEADS_CSV_HEADER, leadsCsv(), LeadsCsvLabels, LeadStage (+12 more)

### Community 151 - "Community 151"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 152 - "Community 152"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 153 - "Community 153"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 154 - "Community 154"
Cohesion: 0.19
Nodes (19): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf(), num() (+11 more)

### Community 155 - "Community 155"
Cohesion: 0.16
Nodes (21): public.connectors, access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch (+13 more)

### Community 156 - "Community 156"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 157 - "Community 157"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 158 - "Community 158"
Cohesion: 0.23
Nodes (18): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+10 more)

### Community 159 - "Community 159"
Cohesion: 0.16
Nodes (15): i18next@catalog:, ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), homeTour(), infoPointTour(), ShowSheet, venueTour() (+7 more)

### Community 160 - "Community 160"
Cohesion: 0.15
Nodes (16): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+8 more)

### Community 161 - "Community 161"
Cohesion: 0.11
Nodes (12): public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), hosting.insert_rows(), app.has_module(), app.log_profile_changes(), app.require_module() (+4 more)

### Community 162 - "Community 162"
Cohesion: 0.13
Nodes (18): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, can(), ACCESS_SUBJECTS (+10 more)

### Community 163 - "Community 163"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 164 - "Community 164"
Cohesion: 0.20
Nodes (17): useVenueSelection, venuesKey, CreateVenueSteps(), TemplatePreview(), useCreateFromTemplate(), VenueBasics, detailedKey, useInvalidateVenues() (+9 more)

### Community 165 - "Community 165"
Cohesion: 0.16
Nodes (18): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+10 more)

### Community 166 - "Community 166"
Cohesion: 0.22
Nodes (16): home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES, root (+8 more)

### Community 167 - "Community 167"
Cohesion: 0.14
Nodes (18): privacyPage(), OUTCOMES, pending, postVerify(), RequestResult, requestTrial(), VerifyResult, visitorUrl (+10 more)

### Community 168 - "Community 168"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 169 - "Community 169"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (16): authorized(), TRIAL_ENDED, activate(), Activation, adminUrl, getRequest(), logError(), messageOf() (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.15
Nodes (17): API_COUNT_LABELS, AUDIT_TABLE_LABELS, auditFieldLabel(), auditTableLabel(), BULK_KINDS, describeAuditChange(), describeAuditDetails(), describeDetails() (+9 more)

### Community 172 - "Community 172"
Cohesion: 0.17
Nodes (17): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, brandingJson() (+9 more)

### Community 173 - "Community 173"
Cohesion: 0.18
Nodes (16): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+8 more)

### Community 174 - "Community 174"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 175 - "Community 175"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 176 - "Community 176"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 177 - "Community 177"
Cohesion: 0.11
Nodes (18): bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, vitest (+10 more)

### Community 178 - "Community 178"
Cohesion: 0.20
Nodes (7): SaveState, SaveOp, SaveQueue, SaveQueueOptions, SaveStatus, deferred(), setup()

### Community 179 - "Community 179"
Cohesion: 0.22
Nodes (15): CopyField(), copyText(), EmbedPanel(), MinimapSection(), EMBED_MAP_SIZE, EMBED_MINIMAP_SIZE, escapeAttribute(), iframeCode() (+7 more)

### Community 180 - "Community 180"
Cohesion: 0.30
Nodes (9): removeEntrancesOf(), Draft, sameEdge(), sameNode(), mergeInto(), mergeNodes(), moveNode(), removeEdge() (+1 more)

### Community 181 - "Community 181"
Cohesion: 0.18
Nodes (13): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+5 more)

### Community 182 - "Community 182"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 183 - "Community 183"
Cohesion: 0.14
Nodes (15): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+7 more)

### Community 184 - "Community 184"
Cohesion: 0.21
Nodes (14): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, AUDIT_LABELS, AUDIT_MODULE_LABELS, AuditLog(), exportCsv() (+6 more)

### Community 185 - "Community 185"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 186 - "Community 186"
Cohesion: 0.18
Nodes (11): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+3 more)

### Community 187 - "Community 187"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 188 - "Community 188"
Cohesion: 0.17
Nodes (13): AUDIT_ACTIONS, AUDIT_EXPORT_LIMIT, AUDIT_LOG_LIMIT, AuditAction, AuditActionSchema, AuditChange, auditChanges(), AuditEvent (+5 more)

### Community 189 - "Community 189"
Cohesion: 0.19
Nodes (15): applyGraphPatch(), edgeLengthM(), apply(), BASE, degree(), draw(), edgeList(), EMPTY (+7 more)

### Community 190 - "Community 190"
Cohesion: 0.12
Nodes (16): dependencies, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports, vitest, license (+8 more)

### Community 191 - "Community 191"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 192 - "Community 192"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 193 - "Community 193"
Cohesion: 0.19
Nodes (14): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, settings, toPatch(), validate(), submit() (+6 more)

### Community 194 - "Community 194"
Cohesion: 0.16
Nodes (16): image, logging, restart, volumes, image, logging, restart, logging (+8 more)

### Community 195 - "Community 195"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 196 - "Community 196"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 197 - "Community 197"
Cohesion: 0.22
Nodes (9): ClosureMarkData, closureMarks(), knownClosures(), base, snapshot, useClosureMap(), CLOSURE_REFRESH_MS, closuresQuery() (+1 more)

### Community 198 - "Community 198"
Cohesion: 0.14
Nodes (14): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, PANDUARAH_DEMO, TLS_DIRECTIVE, VISITOR_DOMAIN, web (+6 more)

### Community 199 - "Community 199"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 200 - "Community 200"
Cohesion: 0.20
Nodes (12): TRIAL_MAX_DAYS, checkTrialRequest(), createRateLimiter(), hasControl(), HOSTED_TRIAL_DAYS, HostedTrialRequestCheck, isEmail(), LIMITS (+4 more)

### Community 201 - "Community 201"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 202 - "Community 202"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 203 - "Community 203"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 204 - "Community 204"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 205 - "Community 205"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 206 - "Community 206"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 207 - "Community 207"
Cohesion: 0.17
Nodes (5): app.audit_parent_gone(), app.fill_audit_module(), audit_events_fill_module, audit_events_module_idx, public.search_audit_events()

### Community 208 - "Community 208"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 209 - "Community 209"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 210 - "Community 210"
Cohesion: 0.30
Nodes (10): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+2 more)

### Community 211 - "Community 211"
Cohesion: 0.36
Nodes (4): vite-plugin-pwa@catalog:, vite-plugin-pwa, thirdPartyNotices(), UI_FONT_NOTICES

### Community 212 - "Community 212"
Cohesion: 0.23
Nodes (3): dayStart(), EventsRepository, VenueEvent

### Community 213 - "Community 213"
Cohesion: 0.17
Nodes (12): depends_on, condition, required, aliases, db, depends_on, image, networks (+4 more)

### Community 214 - "Community 214"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 215 - "Community 215"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 216 - "Community 216"
Cohesion: 0.27
Nodes (8): createVenueDashboardRepository(), VenueDashboardRepository, count(), hasUnpublishedChanges(), parseVenueDashboard(), record(), text(), VenueDashboard

### Community 217 - "Community 217"
Cohesion: 0.21
Nodes (10): EntranceFeature, BASE, corridor, EMPTY, FEATURES, m(), near(), point() (+2 more)

### Community 218 - "Community 218"
Cohesion: 0.24
Nodes (9): DEFAULT_OUTLINE, isConnector, isPolygon, REFERENCE_LAYER_IDS, REFERENCE_OPACITY, referenceFeatureLayers(), removeReference(), setReferenceFloor() (+1 more)

### Community 219 - "Community 219"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 220 - "Community 220"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 221 - "Community 221"
Cohesion: 0.18
Nodes (11): command, environment, image, logging, profiles, restart, volumes, PGPORT (+3 more)

### Community 222 - "Community 222"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 223 - "Community 223"
Cohesion: 0.40
Nodes (8): A6_PT, contentStream(), fixed(), pdfString(), QrCard, qrCardPdf(), card, wrapText()

### Community 224 - "Community 224"
Cohesion: 0.22
Nodes (8): en, id, TRIAL_COPY, TrialCopy, shape(), BUILDING_SIZES, BUILDING_TYPES, BuildingSize

### Community 225 - "Community 225"
Cohesion: 0.20
Nodes (10): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, workbox-window@catalog:, vite (+2 more)

### Community 226 - "Community 226"
Cohesion: 0.38
Nodes (6): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName(), applyBranding()

### Community 227 - "Community 227"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 228 - "Community 228"
Cohesion: 0.22
Nodes (10): environment, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 229 - "Community 229"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 230 - "Community 230"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 231 - "Community 231"
Cohesion: 0.20
Nodes (7): { chromium }, EMBLEMS, font, LOGOS, out, require, root

### Community 232 - "Community 232"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 233 - "Community 233"
Cohesion: 0.31
Nodes (6): date, entries, ChangelogEntry, isReleaseVersion(), parseChangelog(), RELEASE_VERSION_PATTERN

### Community 234 - "Community 234"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 235 - "Community 235"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 236 - "Community 236"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 237 - "Community 237"
Cohesion: 0.42
Nodes (8): app.backup_runs, app.health_alerts, app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx, public.system_health()

### Community 238 - "Community 238"
Cohesion: 0.25
Nodes (8): rest, condition, storage, depends_on, image, logging, restart, volumes

### Community 239 - "Community 239"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 244 - "Community 244"
Cohesion: 0.38
Nodes (4): Demo(), DemoBoundary, DemoMap, DEMO_URL

### Community 245 - "Community 245"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 246 - "Community 246"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 247 - "Community 247"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 248 - "Community 248"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 249 - "Community 249"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 251 - "Community 251"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 252 - "Community 252"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 254 - "Community 254"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 255 - "Community 255"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 256 - "Community 256"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 257 - "Community 257"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 258 - "Community 258"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 259 - "Community 259"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 260 - "Community 260"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 261 - "Community 261"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 262 - "Community 262"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 263 - "Community 263"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 264 - "Community 264"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 265 - "Community 265"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 266 - "Community 266"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 267 - "Community 267"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 268 - "Community 268"
Cohesion: 0.60
Nodes (4): BrandingPreview(), CHIPS, Mark(), RouteSketch()

### Community 269 - "Community 269"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 270 - "Community 270"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 271 - "Community 271"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 272 - "Community 272"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-6238`, `RFC-9562`, `RFC-4180`, `RFC-2045` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3105 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **87 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 33` to `Community 66`, `Community 99`, `Community 41`, `Community 11`, `Community 44`, `Community 108`, `Community 78`, `Community 47`, `Community 16`, `Community 17`, `Community 21`, `Community 90`, `Community 159`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-6238`, `RFC-9562` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.021599078771280072 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 3` to `Community 128`, `Community 2`, `Community 5`, `Community 138`, `Community 11`, `Community 10`, `Community 268`, `Community 16`, `Community 18`, `Community 21`, `Community 25`, `Community 26`, `Community 156`, `Community 29`, `Community 158`, `Community 157`, `Community 33`, `Community 164`, `Community 165`, `Community 38`, `Community 39`, `Community 166`, `Community 41`, `Community 167`, `Community 45`, `Community 47`, `Community 49`, `Community 179`, `Community 55`, `Community 184`, `Community 66`, `Community 75`, `Community 78`, `Community 80`, `Community 81`, `Community 86`, `Community 87`, `Community 90`, `Community 104`, `Community 108`, `Community 244`, `Community 245`, `Community 127`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.01929749327511598 - nodes in this community are weakly interconnected._
- **Why does `@biomejs/biome` connect `Community 129` to `Community 225`, `Community 130`, `Community 72`, `Community 73`, `Community 44`, `Community 112`, `Community 177`, `Community 94`, `Community 88`, `Community 153`, `Community 190`, `Community 31`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03735062751456194 - nodes in this community are weakly interconnected._