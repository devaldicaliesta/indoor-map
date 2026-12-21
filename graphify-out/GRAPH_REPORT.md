# Graph Report - indoor-map  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 11902 nodes · 39209 edges · 382 communities (287 shown, 95 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 561 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8eb6ea53`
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
- Community 277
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
- Community 289
- Community 290
- Community 291
- Community 292
- Community 295
- Community 296
- Community 297
- Community 298
- Community 299
- Community 300
- Community 301
- Community 302
- Community 303
- Community 304
- Community 305
- Community 306
- Community 307
- Community 308
- Community 309
- Community 310
- Community 311
- Community 314
- Community 332

## God Nodes (most connected - your core abstractions)
1. `Button()` - 432 edges
2. `VenueId` - 313 edges
3. `Input()` - 181 edges
4. `test` - 163 edges
5. `cn()` - 159 edges
6. `FormNotice()` - 153 edges
7. `createRepositories()` - 135 edges
8. `toDataError()` - 131 edges
9. `DialogHeader()` - 129 edges
10. `DialogTitle()` - 129 edges

## Surprising Connections (you probably didn't know these)
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `EventSave` --references--> `EventInput`  [EXTRACTED]
  apps/admin/src/features/events/queries.ts → packages/domain/src/event.ts
- `OriginPointDraft` --references--> `Position`  [EXTRACTED]
  apps/admin/src/features/origin-points/queries.ts → packages/domain/src/geometry.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts

## Import Cycles
- None detected.

## Communities (382 total, 95 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (51): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, TestVenue, unitSquare(), AdminShell, EditorPage (+43 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (168): Choice(), ColorField(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), submit(), DeleteAccessGroupDialog() (+160 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (116): RFC-6238, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+108 more)

### Community 3 - "Community 3"
Cohesion: 0.02
Nodes (72): VenueSelection, DataClient, Page, PageQuery, AliasesRepository, BuildingsRepository, CategoriesRepository, ClosuresRepository (+64 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (150): BrandGallery(), Section(), ContrastTable(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage() (+142 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (151): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useAdminTour(), AccessGroupsPanel(), floorLabel() (+143 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (119): submit(), submit(), SnapshotConnectorKind, SnapshotGraph, SnapshotPosition, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft (+111 more)

### Community 7 - "Community 7"
Cohesion: 0.02
Nodes (106): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, EMAIL_UNAVAILABLE_PREFIXES, toAuthError() (+98 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (116): useCurrentProfile(), DataTableGallery(), MODULE_TERMS, useModuleLabel(), HomeRedirect(), INSTALLATION_MODULES, ModulePage(), ModuleRoute() (+108 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (104): i18next@catalog:, InfoPointShell(), PanelMessage(), ROUTE_TOURS, ROUTES_WITHOUT_TOUR, Brand(), demo, DemoBadge() (+96 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (72): seedPublishHistory(), envFile, VENUES, SnapshotPolygon, CONTEXT, VENUES, ADDRESS, Collection (+64 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (87): saveValid(), diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP (+79 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (90): change(), base, snapshot, facility, index, snapshot, DEFAULT_FLOOR_STACK, inRange() (+82 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (92): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+84 more)

### Community 14 - "Community 14"
Cohesion: 0.03
Nodes (45): createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), DEV_KEY, releaseLicense(), resetCheckin(), runScheduledCheckin() (+37 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (93): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+85 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (97): ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, PlanTable(), RESULT_FILTER, Summary(), readTable() (+89 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (78): AccountMenu(), AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody() (+70 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (77): ClosurePlaces, SaveIndicator(), drawKindValue(), KindPicker(), choose(), createForUnit(), editorQueues(), featuresRetry (+69 more)

### Community 19 - "Community 19"
Cohesion: 0.03
Nodes (84): TestRouteState, at(), gzipBytes(), largeVenue(), ring(), InsertedVenue, FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX (+76 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (81): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+73 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (31): ACCOUNTS, env, envFile, globalSetup(), currentLicenseId(), devLicenseFile(), restoreLicense(), capture() (+23 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (70): data, initialAuthRedirectHash, initialAuthRedirectSearch, useVenueSelection, venuesKey, flushEditor(), useClosureNetwork(), useClosurePage() (+62 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (77): createAuthRepository(), signOut(), createRepositories(), toDataError(), fromFunctionError(), fetchAllPages(), listPage(), createAliasesRepository() (+69 more)

### Community 24 - "Community 24"
Cohesion: 0.03
Nodes (47): target, settings, saveJson(), download(), createSnapshotsRepository(), privateFile(), privateLatest(), httpFailure() (+39 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (60): app.check_edge_same_floor(), app.check_unit_single_location(), app.release_units_on_permanent_close(), app.touch_updated_at(), app.user_role(), display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+52 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (68): public.system_settings, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings, public.account_notices (+60 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (77): AnalyticsOverview(), Range, RANGES, Ranked(), SECTIONS, Sparkbars(), Totals(), TrendTable() (+69 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (72): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+64 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (69): currentProfileKey, useAuthSync(), RequireAuth(), AuthLayout(), ACTIVITY_EVENTS, clearActivity(), markActivity(), readLastActivity() (+61 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (74): ClosureDialog(), ClosureForm(), NO_CLOSURES, useClosureDialog, fromVenueInput(), impactText(), offsetMs(), targetLabel() (+66 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (74): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+66 more)

### Community 33 - "Community 33"
Cohesion: 0.04
Nodes (48): Fixtures, LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search() (+40 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (63): PlanBackground, FOCUS_MIN_ZOOM, focusZoom(), geometryBounds(), Corners, areaFilter(), CLOSURE_COLOR, CLOSURE_LAYER_IDS (+55 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (71): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+63 more)

### Community 36 - "Community 36"
Cohesion: 0.04
Nodes (58): NON_RETRYABLE, queryClient, retryDelay(), NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), Tables (+50 more)

### Community 37 - "Community 37"
Cohesion: 0.04
Nodes (62): nearestTarget(), RouteFailure, stepTexts(), graph, index, lobby, radiology, snapshot (+54 more)

### Community 38 - "Community 38"
Cohesion: 0.04
Nodes (49): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.can_access_floor() (+41 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (56): app.on_venue_created(), public.buildings, public.display_settings, public.floors, public.info_points, public.instruction_templates, public.origin_points, public.publications (+48 more)

### Community 40 - "Community 40"
Cohesion: 0.04
Nodes (56): RouteAction(), LABEL_FONT, LATIN, LATIN_EXT, featureName(), featurePosition(), featureView(), OriginView (+48 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (67): signedLicense(), paidLicense(), canonicalize(), fromBase64(), importLicensePublicKey(), isCount(), isDate(), isText() (+59 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (62): exportMap(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS (+54 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (57): licenseFileName(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+49 more)

### Community 44 - "Community 44"
Cohesion: 0.05
Nodes (47): FormPlace, BUILDINGS, FLOORS, g, venueId, capitalize(), closureText(), connectorNames() (+39 more)

### Community 45 - "Community 45"
Cohesion: 0.04
Nodes (44): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+36 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (62): EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings(), venueToday(), INACTIVE, activeSnapshot(), activeVersion() (+54 more)

### Community 47 - "Community 47"
Cohesion: 0.10
Nodes (55): others, TimezoneSelect(), VenuePicker(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker(), FloorFields() (+47 more)

### Community 48 - "Community 48"
Cohesion: 0.04
Nodes (47): FALLBACK_CENTER, FootprintMap(), PolygonSchema, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog: (+39 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (58): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+50 more)

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (51): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, toCollection() (+43 more)

### Community 51 - "Community 51"
Cohesion: 0.05
Nodes (51): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+43 more)

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (58): DEFAULT_FILL, DEFAULT_HEIGHTS, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE, VACANT_UNIT, EDGE_WIDTH_M (+50 more)

### Community 54 - "Community 54"
Cohesion: 0.05
Nodes (48): geometryFromColumn(), geometryToColumn(), nullableGeometryFromColumn(), positionFromColumn(), BuildingRow, codeConflict(), mapBuildingRow(), OutdoorLayer (+40 more)

### Community 55 - "Community 55"
Cohesion: 0.05
Nodes (55): RouteGraphStatus, clock(), DAY_KEYS, OpenStatus(), useMinute(), weekdayIn(), ExploreContext, ExploreData (+47 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (53): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+45 more)

### Community 57 - "Community 57"
Cohesion: 0.04
Nodes (60): @biomejs/biome, @types/node, typescript, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, devDependencies, @biomejs/biome@catalog: (+52 more)

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (46): createGraphInteractions(), onMove(), onUp(), preview(), snapped(), GraphInteractionOptions, GraphNodeDrag, ARROW_IMAGE_ID (+38 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (50): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), AddInput, addProvider(), audit(), gotrueFailure() (+42 more)

### Community 60 - "Community 60"
Cohesion: 0.04
Nodes (58): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog: (+50 more)

### Community 61 - "Community 61"
Cohesion: 0.06
Nodes (51): EulaChoice, InstanceId(), STATE_NOTICE, TrialForm(), Banner(), CheckinNotice(), date, LicenseNotice() (+43 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (47): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+39 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (49): inVenueTime(), CompletenessSection(), Dashboard(), Figure(), LocationsSection(), number, OperationsSection(), PublicationSection() (+41 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (41): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+33 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (47): ModuleNav, ROLE_LABELS, accountsKey, providersKey, useAddSsoProvider(), useRegisterSsoAccount(), useRemoveSsoProvider(), useSsoAccounts() (+39 more)

### Community 66 - "Community 66"
Cohesion: 0.04
Nodes (28): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+20 more)

### Community 67 - "Community 67"
Cohesion: 0.05
Nodes (54): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog:, react@catalog: (+46 more)

### Community 68 - "Community 68"
Cohesion: 0.07
Nodes (42): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, useVenueBranding(), snapshot, VenueBrand (+34 more)

### Community 69 - "Community 69"
Cohesion: 0.05
Nodes (21): AuthRepository, MfaRepository, ProfilesRepository, SsoRepository, UsersRepository, Db, DEMO_USERS, demoClosures() (+13 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (36): FloorPlanVersion, key(), listWithUrls(), useFloorPlans(), useUploadFloorPlan(), candidateLabels(), CandidateList(), ImageSource() (+28 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (33): PlacementSave, DataClientConfig, AnalyticsConfig, AnalyticsRepository, DISABLED, blank(), checkPlacementImage(), PlacementDecision (+25 more)

### Community 72 - "Community 72"
Cohesion: 0.07
Nodes (42): LibraryModel, MODEL_SCALE, parseModelRef(), three@catalog:, build3dFeatures(), buildStackFeatures(), resolveHeight(), StackedFloor (+34 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (48): canvasArea(), buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS (+40 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (45): DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), change(), Toggle(), ANCHOR_OWNERS, Facts() (+37 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (42): passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), AnalyticsSettings(), SystemInput (+34 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (46): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+38 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (42): expected(), mapCategoryRow(), customFieldsOf(), FloorEmbed, hoursToRows(), IMAGE_EXTENSIONS, IMPORT_BATCH, LocationImages (+34 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (28): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS, seenKey (+20 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (23): SheetSnap, createExploreStore(), ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+15 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (20): appServers, args, CI, projectArgs, PHONE, perfEnv, tls, Violation (+12 more)

### Community 84 - "Community 84"
Cohesion: 0.04
Nodes (48): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+40 more)

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (42): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+34 more)

### Community 86 - "Community 86"
Cohesion: 0.05
Nodes (45): @indoor/data@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/data@workspace:* (+37 more)

### Community 87 - "Community 87"
Cohesion: 0.09
Nodes (35): crowdAreas(), floorCollection(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS, VenueDemo() (+27 more)

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (31): AccessGroupsRepository, FieldRow, mapFieldRow(), mapLocationTypeRow(), toFieldRow(), TypeRow, field, ACCESS_GROUP_NAME_MAX (+23 more)

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (32): closures_venue_period_idx, nav_edges_floor_idx, nav_edges_unique_pair, nav_nodes_floor_idx, nav_nodes_geom_idx, public.closures, public.connector_stops, public.connectors (+24 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (17): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+9 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (38): TRIAL_FEATURES, TRIAL_MIN_DAYS, checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal(), OnPremTrialRequest (+30 more)

### Community 92 - "Community 92"
Cohesion: 0.11
Nodes (37): SnapshotNavNode, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor() (+29 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (35): chooseImage(), LocationImagesField(), accept(), FILTERS, IMAGE_PROBLEMS, MediaThumb(), UploadButton(), UsageCell() (+27 more)

### Community 94 - "Community 94"
Cohesion: 0.09
Nodes (29): downloadPdf(), downloadPng(), INSTRUCTIONS, save(), A6_PT, contentStream(), fixed(), pdfString() (+21 more)

### Community 95 - "Community 95"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (34): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+26 more)

### Community 97 - "Community 97"
Cohesion: 0.08
Nodes (30): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, EntranceField(), EntranceState, IDLE (+22 more)

### Community 98 - "Community 98"
Cohesion: 0.09
Nodes (33): english(), locationDescription(), DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), matchesPlace(), NO_DIRECTORY_FILTER (+25 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (41): dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog:, @indoor/domain@workspace:*, lucide-react@catalog:, radix-ui@catalog:, sonner@catalog: (+33 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (31): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+23 more)

### Community 101 - "Community 101"
Cohesion: 0.08
Nodes (34): OUTCOMES, pending, RequestResult, requestTrial(), VerifyResult, visitorUrl, en, id (+26 more)

### Community 102 - "Community 102"
Cohesion: 0.13
Nodes (32): EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section(), ShowOnMap() (+24 more)

### Community 103 - "Community 103"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 104 - "Community 104"
Cohesion: 0.06
Nodes (11): VisitorPage, shot(), visitorSearch(), publishRules(), changingTarget(), connectorKinds(), organicTitles(), PNG (+3 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (31): isColorValue(), aliasesKey(), AliasField(), PROBLEM_MESSAGES, useAliasDraft(), FacilityTypeDialog(), submit(), NAME_MESSAGES (+23 more)

### Community 106 - "Community 106"
Cohesion: 0.09
Nodes (30): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+22 more)

### Community 107 - "Community 107"
Cohesion: 0.08
Nodes (23): Props, KIND_ORDER, PlaceKind, PlaceSources, POINT_NAME, RouteSources, EditorSession, facilityTypesKey() (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.14
Nodes (28): ExportRequest, ExportResult, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport, ImdfExportInput (+20 more)

### Community 109 - "Community 109"
Cohesion: 0.12
Nodes (28): iconSpecs(), data, NONE, categoryIconSpecs(), facilityIconSpecs(), failure, useMapAvailable(), useMapShown() (+20 more)

### Community 110 - "Community 110"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 111 - "Community 111"
Cohesion: 0.09
Nodes (12): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), capture() (+4 more)

### Community 112 - "Community 112"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 113 - "Community 113"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 114 - "Community 114"
Cohesion: 0.08
Nodes (21): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+13 more)

### Community 115 - "Community 115"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (23): DEFAULT_INSTRUCTION_TEMPLATES, ACCESSIBLE_WALK_SPEED_MPS, CONNECTOR_SECONDS, connectorSeconds(), DurationOptions, routeMinutes(), routeSeconds(), WALK_SPEED_MPS (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.09
Nodes (17): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+9 more)

### Community 118 - "Community 118"
Cohesion: 0.12
Nodes (30): MapLabel, kind, LABEL_LAYER_ID, LABEL_SOURCE_ID, labelCollection(), labelProperties(), PLACEMENT, TextAnchor (+22 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (31): SnapshotGeometry, ValidatedFeature, CONNECTOR_ACTIONS, connectorSteps(), fillTemplate(), INSTRUCTION_PLACEHOLDERS, InstructionPlaceholder, placeholderValue() (+23 more)

### Community 120 - "Community 120"
Cohesion: 0.06
Nodes (33): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+25 more)

### Community 121 - "Community 121"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (19): page, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice (+11 more)

### Community 124 - "Community 124"
Cohesion: 0.12
Nodes (27): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+19 more)

### Community 125 - "Community 125"
Cohesion: 0.17
Nodes (23): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.09
Nodes (29): API_KEY_NAME_MAX, API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse (+21 more)

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (25): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+17 more)

### Community 128 - "Community 128"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (22): AccessGroupSelect(), drawKindLabel(), FEATURE_KIND_LABELS, OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, CommitInput(), hasHeight(), HeightField() (+14 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (27): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), toPatch(), validate(), submit() (+19 more)

### Community 131 - "Community 131"
Cohesion: 0.12
Nodes (25): EntranceRow(), EntrancesForm(), submit(), KIND_LABELS, MESSAGES, pointOf(), Row, toRow() (+17 more)

### Community 132 - "Community 132"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 133 - "Community 133"
Cohesion: 0.08
Nodes (12): base(), playlist(), PNG, setUp(), slide(), event(), placement(), playlist() (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.12
Nodes (27): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS (+19 more)

### Community 135 - "Community 135"
Cohesion: 0.10
Nodes (23): ahead(), ORIGIN_LAYER_IDS, ORIGIN_SOURCE_ID, originCollection(), originLayers(), appliedColors, feature(), FLOW_DASHES (+15 more)

### Community 136 - "Community 136"
Cohesion: 0.08
Nodes (28): react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog: (+20 more)

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 138 - "Community 138"
Cohesion: 0.18
Nodes (20): VenueSpec, airportStation, campus, custom, factoryWarehouse, hospital, hours, office (+12 more)

### Community 139 - "Community 139"
Cohesion: 0.11
Nodes (20): Json, FeatureProps, FeatureRow, finiteNumber(), labelProps(), mapFeatureRow(), modelProps(), propsOf() (+12 more)

### Community 140 - "Community 140"
Cohesion: 0.08
Nodes (27): @tanstack/react-query@catalog:, @tanstack/react-query, dependencies, @indoor/data@workspace:*, @indoor/domain@workspace:*, lucide-react@catalog:, react@catalog:, react-dom@catalog: (+19 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (25): PlaceDisplay, PlaceField(), choose(), onKeyDown(), floorText(), placeKey(), placeName(), PlaceOption (+17 more)

### Community 142 - "Community 142"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 143 - "Community 143"
Cohesion: 0.11
Nodes (26): ANALYTICS_DEVICE_LABELS, ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCE_LABELS, ANALYTICS_SOURCES, AnalyticsContext (+18 more)

### Community 144 - "Community 144"
Cohesion: 0.12
Nodes (17): areaM2(), polygonAreaM2(), ringAreaM2(), roundAreaM2(), distanceM(), haversineM(), LabelPlacement, LabelDisplay (+9 more)

### Community 145 - "Community 145"
Cohesion: 0.17
Nodes (23): fontCss(), main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document() (+15 more)

### Community 146 - "Community 146"
Cohesion: 0.14
Nodes (24): useCrowdView(), ANALYTICS_TARGET_KINDS, AnalyticsTargetKind, byCountThenId(), CrowdEdge, CrowdPeak, CrowdPlace, edgesOf() (+16 more)

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 148 - "Community 148"
Cohesion: 0.13
Nodes (26): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES, GeometryIssueCode (+18 more)

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (21): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+13 more)

### Community 150 - "Community 150"
Cohesion: 0.15
Nodes (23): useSaveDisplaySettings(), LabelsForm(), submit(), LANGUAGE_NAMES, TermFields(), VenueTemplateSchema, checkLabels(), DEFAULT_LABELS (+15 more)

### Community 151 - "Community 151"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 152 - "Community 152"
Cohesion: 0.08
Nodes (24): dependencies, zod@catalog:, vitest@catalog:, exports, ./export, ./fixtures/*, ./license, ./license-issue (+16 more)

### Community 153 - "Community 153"
Cohesion: 0.20
Nodes (22): roomGeometry(), Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot(), findEar() (+14 more)

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 155 - "Community 155"
Cohesion: 0.09
Nodes (23): @playwright/test@catalog:, @playwright/test, marked, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, marked@catalog: (+15 more)

### Community 156 - "Community 156"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (19): Choice(), InfoPointDialog(), InfoPointDialogTarget, InfoPointForm(), Places, PROBLEMS, PlaylistDraft, playlistDraft() (+11 more)

### Community 158 - "Community 158"
Cohesion: 0.15
Nodes (21): DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES, deliveriesKey, keysKey, root, useApiKeys() (+13 more)

### Community 159 - "Community 159"
Cohesion: 0.13
Nodes (19): FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, useTypeChoice(), change(), lostOnChange(), CustomField, CustomFieldProblem, customFieldsSchema() (+11 more)

### Community 160 - "Community 160"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 161 - "Community 161"
Cohesion: 0.14
Nodes (19): ApiScope, allowIp, allowKey, ApiError, ApiKeyInfo, bearer(), corsHeaders, json() (+11 more)

### Community 162 - "Community 162"
Cohesion: 0.11
Nodes (10): FormState, ApiKeyInput, DeliveryFilters, IntegrationsRepository, WebhookInput, ApiKey, Webhook, WebhookDelivery (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.16
Nodes (15): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), Prefetch, PrefetchHolder, take() (+7 more)

### Community 164 - "Community 164"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 165 - "Community 165"
Cohesion: 0.13
Nodes (17): confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult(), SCAN_CONFIDENCE_LABELS, SCAN_MIN_ROOM_M2 (+9 more)

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (15): gridGraph(), { performance }, at(), corridor(), edge(), node(), pathOf(), distance() (+7 more)

### Community 167 - "Community 167"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 168 - "Community 168"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 169 - "Community 169"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 170 - "Community 170"
Cohesion: 0.21
Nodes (18): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, installation(), modelOf(), num(), numOrNull() (+10 more)

### Community 171 - "Community 171"
Cohesion: 0.15
Nodes (17): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+9 more)

### Community 172 - "Community 172"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 173 - "Community 173"
Cohesion: 0.24
Nodes (16): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES (+8 more)

### Community 174 - "Community 174"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 175 - "Community 175"
Cohesion: 0.10
Nodes (20): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+12 more)

### Community 176 - "Community 176"
Cohesion: 0.16
Nodes (13): ActorRow, asRecord(), AuditFilters, AuditRepository, AuditRow, mapAuditRows(), toPerson(), actor (+5 more)

### Community 177 - "Community 177"
Cohesion: 0.14
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_KEYS (+8 more)

### Community 178 - "Community 178"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 180 - "Community 180"
Cohesion: 0.19
Nodes (18): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+10 more)

### Community 181 - "Community 181"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 182 - "Community 182"
Cohesion: 0.13
Nodes (19): image, logging, restart, logging, aliases, depends_on, image, logging (+11 more)

### Community 183 - "Community 183"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 184 - "Community 184"
Cohesion: 0.12
Nodes (11): CadConverterRepository, CadLayer, CadRender, CadVectorLayers, DXF, Messages, SCAN, STATUS_KINDS (+3 more)

### Community 185 - "Community 185"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 186 - "Community 186"
Cohesion: 0.27
Nodes (16): ConnectorFormBody(), submit(), changeKind(), CONNECTOR_KIND_LABELS, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formDraft() (+8 more)

### Community 187 - "Community 187"
Cohesion: 0.17
Nodes (16): count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS, changeCount() (+8 more)

### Community 188 - "Community 188"
Cohesion: 0.22
Nodes (15): CopyField(), copyText(), EmbedPanel(), MinimapSection(), EMBED_MAP_SIZE, EMBED_MINIMAP_SIZE, escapeAttribute(), iframeCode() (+7 more)

### Community 189 - "Community 189"
Cohesion: 0.15
Nodes (13): ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, beforeHide, choice, hide(), listeners, PrivacyChoice (+5 more)

### Community 190 - "Community 190"
Cohesion: 0.20
Nodes (14): app.asset_in_use(), app.enforce_placement_image(), app.placement_locations_write(), app.placements_before_write(), objects_placement_image, placement_locations_location_idx, placement_locations_write, placements_before_write (+6 more)

### Community 191 - "Community 191"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 192 - "Community 192"
Cohesion: 0.17
Nodes (16): PERMISSION_MODULE_LABELS, API_COUNT_LABELS, AUDIT_TABLE_LABELS, auditFieldLabel(), auditTableLabel(), BULK_KINDS, describeAuditChange(), describeDetails() (+8 more)

### Community 193 - "Community 193"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 194 - "Community 194"
Cohesion: 0.20
Nodes (16): onBeforeHide(), privacyChoice(), track(), analyticsConfigQuery, embedded(), originEvent(), Payload, RoutePayload (+8 more)

### Community 195 - "Community 195"
Cohesion: 0.12
Nodes (17): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+9 more)

### Community 196 - "Community 196"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 197 - "Community 197"
Cohesion: 0.12
Nodes (3): LicenseRepository, LicenseLimits, QuotaUsage

### Community 198 - "Community 198"
Cohesion: 0.17
Nodes (14): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), MAX_GLB_BYTES (+6 more)

### Community 199 - "Community 199"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 200 - "Community 200"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 201 - "Community 201"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 202 - "Community 202"
Cohesion: 0.13
Nodes (15): @indoor/domain, dependencies, @indoor/domain@workspace:*, vitest@catalog:, exports, vitest, license, name (+7 more)

### Community 203 - "Community 203"
Cohesion: 0.17
Nodes (9): PUBLISH_SCHEDULE_LIST_LIMIT, PublishSchedulesRepository, ScheduleRow, PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus, SCHEDULE_MAX_AHEAD_DAYS, SCHEDULE_NOTES_MAX (+1 more)

### Community 204 - "Community 204"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 205 - "Community 205"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 206 - "Community 206"
Cohesion: 0.23
Nodes (9): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, notificationKindsFor(), NotificationPreferences, RECIPIENT_ROLES (+1 more)

### Community 207 - "Community 207"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 208 - "Community 208"
Cohesion: 0.21
Nodes (11): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, WrittenUnit, Polygonal (+3 more)

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (11): AUDIT_ACTIONS, AUDIT_EXPORT_LIMIT, AUDIT_LOG_LIMIT, AUDIT_MODULES, AuditActionSchema, AuditChange, auditChanges(), AuditModuleSchema (+3 more)

### Community 210 - "Community 210"
Cohesion: 0.14
Nodes (9): ClosureFeature, connectors, edges, graph, hall, nodes, now, options (+1 more)

### Community 211 - "Community 211"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 212 - "Community 212"
Cohesion: 0.26
Nodes (11): submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult, ssoMetadataProblem() (+3 more)

### Community 213 - "Community 213"
Cohesion: 0.28
Nodes (10): keyOf(), readDeviceToken(), saveDeviceToken(), DeviceAccess, useInfoPointDevice(), beat(), INFO_POINT_HEARTBEAT_SECONDS, INFO_POINT_OFFLINE_SECONDS (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.15
Nodes (13): depends_on, image, logging, restart, volumes, condition, required, db (+5 more)

### Community 215 - "Community 215"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 216 - "Community 216"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 217 - "Community 217"
Cohesion: 0.21
Nodes (9): PublishedVenue, Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, ROLES, signedIn(), UI_CHECKS (+1 more)

### Community 218 - "Community 218"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 219 - "Community 219"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 220 - "Community 220"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 221 - "Community 221"
Cohesion: 0.30
Nodes (10): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+2 more)

### Community 222 - "Community 222"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 223 - "Community 223"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 224 - "Community 224"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 225 - "Community 225"
Cohesion: 0.17
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 226 - "Community 226"
Cohesion: 0.27
Nodes (11): ANALYTICS_BATCH_MAX, ANALYTICS_BODY_MAX_BYTES, sanitizeAnalyticsEvents(), allow, BUSY, clientAddress(), config(), corsHeaders (+3 more)

### Community 227 - "Community 227"
Cohesion: 0.20
Nodes (10): FACILITY_TYPE_NAME_MAX, FacilityIconFileCheck, FacilityIconFileProblem, FacilityIconFormat, FacilityTypeNameProblem, ICON_EXTENSION, ICON_MIME, NameProblem (+2 more)

### Community 228 - "Community 228"
Cohesion: 0.24
Nodes (9): DEFAULT_OUTLINE, isConnector, isPolygon, REFERENCE_LAYER_IDS, REFERENCE_OPACITY, referenceFeatureLayers(), removeReference(), setReferenceFloor() (+1 more)

### Community 229 - "Community 229"
Cohesion: 0.25
Nodes (10): commit(), submit(), Calibration(), GeoreferencePanel(), meters, NumberField(), commit(), parseDecimal() (+2 more)

### Community 230 - "Community 230"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 231 - "Community 231"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 232 - "Community 232"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 233 - "Community 233"
Cohesion: 0.20
Nodes (6): input(), openModule(), PATHS, PNG, seedLocations(), signedIn()

### Community 234 - "Community 234"
Cohesion: 0.25
Nodes (8): ANALYTICS_ROUTE_EDGES_MAX, bytes(), utf8Length(), context, edge(), edges(), route(), visit

### Community 235 - "Community 235"
Cohesion: 0.35
Nodes (9): app.backup_runs, app.health_alerts, app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx, public.system_health() (+1 more)

### Community 236 - "Community 236"
Cohesion: 0.31
Nodes (8): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, AUDIT_LABELS, AUDIT_MODULE_LABELS, describeAuditDetails(), exportCsv()

### Community 237 - "Community 237"
Cohesion: 0.31
Nodes (5): createRouteRecorder(), RouteRecorderOptions, EDGES, setup(), AnalyticsRouteEdges

### Community 238 - "Community 238"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 239 - "Community 239"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 240 - "Community 240"
Cohesion: 0.38
Nodes (7): Cell, cell(), CellQueue, centroidCell(), labelPoint(), segmentDistanceSq(), signedDistance()

### Community 241 - "Community 241"
Cohesion: 0.20
Nodes (4): hosting.insert_rows(), pg_temp.edge_count(), pg_temp.license(), pg_temp.attempt()

### Community 242 - "Community 242"
Cohesion: 0.50
Nodes (7): articles, articleLinks(), articleTitle(), parseInline(), parseMarkdown(), plain(), slugify()

### Community 243 - "Community 243"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 244 - "Community 244"
Cohesion: 0.36
Nodes (7): IDP_METADATA_URL, IDP_PASSWORD, SSO_DOMAIN, capture(), removeSsoData(), shot(), ssoSignIn()

### Community 245 - "Community 245"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 246 - "Community 246"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 247 - "Community 247"
Cohesion: 0.31
Nodes (7): writeOpening(), containsPoint(), doorSegment(), polygonsOf(), Rings, RFC-7946, pointInRing()

### Community 248 - "Community 248"
Cohesion: 0.31
Nodes (6): PictogramKey, TemplateCategory, LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 249 - "Community 249"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 250 - "Community 250"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 251 - "Community 251"
Cohesion: 0.32
Nodes (5): drawUnit(), newDb(), PNG, signIn(), square()

### Community 252 - "Community 252"
Cohesion: 0.25
Nodes (4): boundary, features, FixtureFeature, issues

### Community 253 - "Community 253"
Cohesion: 0.25
Nodes (4): context, existing, header, type

### Community 254 - "Community 254"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 255 - "Community 255"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 256 - "Community 256"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 258 - "Community 258"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 259 - "Community 259"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 260 - "Community 260"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 261 - "Community 261"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 263 - "Community 263"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 264 - "Community 264"
Cohesion: 0.33
Nodes (4): openPublish(), runDue(), scheduleViaUi(), venueLocal()

### Community 265 - "Community 265"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 266 - "Community 266"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 267 - "Community 267"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 268 - "Community 268"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 269 - "Community 269"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 270 - "Community 270"
Cohesion: 0.53
Nodes (3): EDITOR_TOUR, isEditorBusy(), idle

### Community 271 - "Community 271"
Cohesion: 0.73
Nodes (5): PrivacyNotice(), PrivacyToggle(), choosePrivacy(), useAnalyticsConfig(), usePrivacyChoice()

### Community 272 - "Community 272"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 273 - "Community 273"
Cohesion: 0.67
Nodes (4): check(), die(), say(), uji-paket.sh script

### Community 274 - "Community 274"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 275 - "Community 275"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 276 - "Community 276"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 277 - "Community 277"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 278 - "Community 278"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 279 - "Community 279"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 280 - "Community 280"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 281 - "Community 281"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 282 - "Community 282"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 283 - "Community 283"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 284 - "Community 284"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 285 - "Community 285"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 286 - "Community 286"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 287 - "Community 287"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `TARGETS`, `RFC-6238`, `RFC-9562`, `RFC-4180` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **95 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VenueId` connect `Community 3` to `Community 0`, `Community 1`, `Community 129`, `Community 131`, `Community 4`, `Community 5`, `Community 2`, `Community 7`, `Community 8`, `Community 9`, `Community 264`, `Community 139`, `Community 10`, `Community 141`, `Community 130`, `Community 16`, `Community 15`, `Community 18`, `Community 19`, `Community 144`, `Community 22`, `Community 150`, `Community 24`, `Community 23`, `Community 28`, `Community 157`, `Community 31`, `Community 163`, `Community 36`, `Community 40`, `Community 42`, `Community 44`, `Community 47`, `Community 50`, `Community 54`, `Community 55`, `Community 186`, `Community 188`, `Community 189`, `Community 62`, `Community 63`, `Community 194`, `Community 69`, `Community 71`, `Community 203`, `Community 79`, `Community 83`, `Community 213`, `Community 88`, `Community 90`, `Community 93`, `Community 96`, `Community 98`, `Community 227`, `Community 102`, `Community 105`, `Community 233`, `Community 107`, `Community 108`, `Community 109`, `Community 117`, `Community 251`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `TARGETS`, `RFC-6238` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.024467187557316313 - nodes in this community are weakly interconnected._
- **Why does `react-i18next` connect `Community 9` to `Community 194`, `Community 67`, `Community 131`, `Community 4`, `Community 230`, `Community 102`, `Community 136`, `Community 40`, `Community 13`, `Community 109`, `Community 271`, `Community 47`, `Community 17`, `Community 20`, `Community 55`, `Community 62`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04487107095802748 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 1` to `Community 129`, `Community 258`, `Community 131`, `Community 4`, `Community 5`, `Community 8`, `Community 9`, `Community 141`, `Community 13`, `Community 271`, `Community 16`, `Community 17`, `Community 18`, `Community 22`, `Community 150`, `Community 28`, `Community 157`, `Community 30`, `Community 31`, `Community 32`, `Community 158`, `Community 35`, `Community 40`, `Community 173`, `Community 47`, `Community 48`, `Community 50`, `Community 56`, `Community 186`, `Community 187`, `Community 188`, `Community 61`, `Community 62`, `Community 63`, `Community 65`, `Community 70`, `Community 75`, `Community 76`, `Community 87`, `Community 93`, `Community 97`, `Community 229`, `Community 101`, `Community 102`, `Community 105`, `Community 109`, `Community 125`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02328935420116447 - nodes in this community are weakly interconnected._