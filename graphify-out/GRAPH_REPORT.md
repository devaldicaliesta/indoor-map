# Graph Report - indoor-map  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 12019 nodes · 39718 edges · 364 communities (267 shown, 97 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 567 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c613bdaf`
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
- Community 313

## God Nodes (most connected - your core abstractions)
1. `Button()` - 432 edges
2. `VenueId` - 316 edges
3. `Input()` - 181 edges
4. `test` - 171 edges
5. `cn()` - 159 edges
6. `FormNotice()` - 155 edges
7. `createRepositories()` - 135 edges
8. `toDataError()` - 131 edges
9. `DialogHeader()` - 129 edges
10. `DialogTitle()` - 129 edges

## Surprising Connections (you probably didn't know these)
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `VenueSpec` --references--> `VenueType`  [EXTRACTED]
  e2e/support/varied-venues.ts → packages/domain/src/venue.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `Devices` --references--> `VenueId`  [EXTRACTED]
  tests/perf/specs/info-points.setup.ts → packages/domain/src/ids.ts

## Import Cycles
- None detected.

## Communities (364 total, 97 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (215): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog() (+207 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (140): createRepositories(), DataClient, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+132 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (166): createAuthRepository(), signOut(), Tables, TablesUpdate, CODE_RULES, CodeRule, DataErrorKind, DEFAULT_MESSAGES (+158 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (180): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), DataTableGallery(), inVenueTime() (+172 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (171): others, TimezoneSelect(), VenuePicker(), all, buildings, floorFeatures(), floors, MapPreview() (+163 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (42): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, unitSquare(), AdminShell, EditorPage, EditorTool (+34 more)

### Community 6 - "Community 6"
Cohesion: 0.02
Nodes (134): Draft, move(), CategoriesRepository, CategoryRow, createCategoriesRepository(), removeFile(), saveError(), uploadIcon() (+126 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (133): EMPTY, RouteEndName, submit(), submit(), ClosureMarkData, haversineM(), Geometry, SnapshotConnector (+125 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (145): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+137 more)

### Community 9 - "Community 9"
Cohesion: 0.02
Nodes (155): LabelFields(), change(), Row, DEFAULT_FLOOR_STACK, FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN, FloorStack (+147 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (137): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+129 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (89): NON_RETRYABLE, queryClient, retryDelay(), NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), ACCOUNT_INACTIVE_MESSAGE (+81 more)

### Community 12 - "Community 12"
Cohesion: 0.03
Nodes (123): useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, initialAuthRedirectSearch, useVenueSelection, venuesKey, accessGroupsKey() (+115 more)

### Community 13 - "Community 13"
Cohesion: 0.03
Nodes (54): RFC-6238, env, envFile, freshInstallation(), withoutLastAdminGuard(), currentLicenseId(), DEV_KEY, devLicenseFile() (+46 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (92): BrandGallery(), Section(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu(), FeatureItem() (+84 more)

### Community 15 - "Community 15"
Cohesion: 0.03
Nodes (98): NO_STATUS, NODE_ROLE_LABELS, geometryOf(), RouteLayer(), NavNodeRole, FOCUS_MIN_ZOOM, focusFeature(), focusZoom() (+90 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (86): changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formDraft(), formFloorIds(), FormPlace, initialForm() (+78 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (71): SnapshotPolygon, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, CONTEXT, VENUES (+63 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (102): useFloorSelection(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, PlanTable(), RESULT_FILTER, Summary() (+94 more)

### Community 19 - "Community 19"
Cohesion: 0.03
Nodes (39): DataClientConfig, Page, PageQuery, AliasesRepository, AnalyticsConfig, AnalyticsRepository, DISABLED, AuditRepository (+31 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (75): PanelMessage(), VisitorShell(), useSnapshot(), useRestrictedGraphs(), knownClosures(), CLOSURE_REFRESH_MS, closuresQuery(), useLiveClosures() (+67 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (75): useVenueGraph(), otherFloors(), instructionTemplatesKey(), useInfoPoints(), useInstructionTemplates(), useOriginPoints(), useVenueFeatures(), RouteSources (+67 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (61): app.check_edge_same_floor(), app.check_unit_single_location(), app.on_venue_created(), app.release_units_on_permanent_close(), app.touch_updated_at(), display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+53 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (71): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+63 more)

### Community 25 - "Community 25"
Cohesion: 0.04
Nodes (58): app.user_role(), public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate (+50 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (44): LoginPage, InvitedUser, inviteUser(), countMails(), Mail, MailpitDetail, MailpitSummary, search() (+36 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (25): VisitorPage, createVariedVenues(), specs(), VenueSpec, shownDistance(), walkedEdgeIds(), shot(), visitorSearch() (+17 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (76): signedLicense(), paidLicense(), canonicalize(), fromBase64(), importLicensePublicKey(), isCount(), isDate(), isText() (+68 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (80): stringList(), toLicenseKey(), addDays(), addYear(), dayStart(), fail(), isCount(), isoSeconds() (+72 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (66): app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.publish_abort(), public.delete_connector(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings (+58 more)

### Community 31 - "Community 31"
Cohesion: 0.04
Nodes (55): base, snapshot, facility, index, snapshot, at(), gzipBytes(), largeVenue() (+47 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (65): SaveIndicator(), DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), Toggle(), EntranceField(), FeatureButton() (+57 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (66): loadReference(), ReferenceLayer(), useEditorSession(), GeoreferenceMap(), resize(), FALLBACK_CENTER, footprintBox(), loadImageSize() (+58 more)

### Community 34 - "Community 34"
Cohesion: 0.03
Nodes (44): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+36 more)

### Community 35 - "Community 35"
Cohesion: 0.04
Nodes (57): floors_building_idx, floors_one_outdoor_per_venue, nav_edges_floor_idx, nav_edges_unique_pair, nav_nodes_floor_idx, nav_nodes_geom_idx, public.buildings, public.connector_stops (+49 more)

### Community 36 - "Community 36"
Cohesion: 0.05
Nodes (38): appServers, args, CI, projectArgs, input(), openModule(), PATHS, PNG (+30 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (63): MODULE_TERMS, MODULE_NAV, ModuleNav, ROLE_LABELS, allHelpSlugs(), HelpArticle, helpArticle(), helpContents() (+55 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (61): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+53 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (61): licenseFileName(), HOSTED_TRIAL_DAYS, HostedTrialRequestInput, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail (+53 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (63): exportMap(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+55 more)

### Community 41 - "Community 41"
Cohesion: 0.05
Nodes (54): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), closures_venue_period_idx, public.closures, app.log_settings_changed() (+46 more)

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (57): MapFeatureProperties, build3dFeatures(), buildStackFeatures(), EDGE_WIDTH_M, Feature3dProperties, Floor3dCollection, FLOOR_3D_SOURCE_ID, FLOOR_3D_STACK_SOURCE_ID (+49 more)

### Community 43 - "Community 43"
Cohesion: 0.05
Nodes (24): PlacementSave, ACCOUNTS, globalSetup(), DataTablePage, drawPlan(), multiPagePdf(), openGallery(), capture() (+16 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (58): currentProfileKey, AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe(), SidebarState, useSidebar (+50 more)

### Community 45 - "Community 45"
Cohesion: 0.04
Nodes (55): StepFocus, stepFocus(), useRestrictedOnly(), useTestRoutePlan(), publishRules(), changingTarget(), connectorKinds(), InfoPointPlace (+47 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (60): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, hasBlockingFindings(), venueToday(), activeSnapshot(), activeVersion() (+52 more)

### Community 47 - "Community 47"
Cohesion: 0.05
Nodes (55): DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE, VACANT_UNIT (+47 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 49 - "Community 49"
Cohesion: 0.04
Nodes (38): licenses_one_current, public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), public.license_checkin_claim() (+30 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (50): GraphLayer(), graphViews(), neighbourPositions(), createGraphInteractions(), onMove(), onUp(), preview(), snapped() (+42 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (55): BUILDING_SIZES, BUILDING_TYPES, CSV_LABELS, date, dateTime, REJECT_REASONS, STAGES, BlocklistPanel() (+47 more)

### Community 52 - "Community 52"
Cohesion: 0.04
Nodes (61): @biomejs/biome, @types/node, typescript, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, devDependencies, @biomejs/biome@catalog: (+53 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (51): PERMISSION_MODULE_LABELS, AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS (+43 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (51): data, NONE, placementClicked, placementViewed, EventDetail(), EventList(), EventRow(), KindBadge() (+43 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (48): OriginChooser(), OriginRow(), OriginTapHint(), useOriginName(), PlacementBanner(), AddStop(), targetOfHit(), RouteFailure (+40 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (45): ExportResult, RFC-9562, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport, ImdfExportInput (+37 more)

### Community 57 - "Community 57"
Cohesion: 0.06
Nodes (45): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, BrandingProblem (+37 more)

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (51): AnalyticsQueue, hide(), ANALYTICS_BATCH_MAX, ANALYTICS_BODY_MAX_BYTES, ANALYTICS_DEVICE_LABELS, ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX (+43 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (47): AddInput, addProvider(), audit(), gotrueFailure(), RemoveInput, removeProvider(), InviteInput, inviteScope() (+39 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (49): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+41 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (49): RouteGraphStatus, clock(), DAY_KEYS, OpenStatus(), useMinute(), weekdayIn(), nearestTarget(), ExploreContext (+41 more)

### Community 62 - "Community 62"
Cohesion: 0.04
Nodes (27): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+19 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (48): fromVenueInput(), impactText(), offsetMs(), places, toVenueInput(), zoneParts(), submit(), CONNECTOR_KIND_LABELS (+40 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (36): createAnalyticsRepository(), createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), DEEP_LINK_COORDINATE_DECIMALS (+28 more)

### Community 65 - "Community 65"
Cohesion: 0.05
Nodes (22): SheetSnap, createExploreStore(), ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+14 more)

### Community 66 - "Community 66"
Cohesion: 0.06
Nodes (39): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+31 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 68 - "Community 68"
Cohesion: 0.05
Nodes (50): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+42 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (38): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+30 more)

### Community 70 - "Community 70"
Cohesion: 0.06
Nodes (41): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+33 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (48): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GeometryIssueCode, GeometryValidationOptions (+40 more)

### Community 72 - "Community 72"
Cohesion: 0.06
Nodes (28): COORDINATE_DECIMALS, createFeatureEditor(), onClick(), drawStyles(), EditableFeature, editableFlags(), FeatureEditor, FeatureEditorCallbacks (+20 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (28): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS, seenKey (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (32): Json, FeatureProps, FeatureRow, finiteNumber(), labelProps(), mapFeatureRow(), modelProps(), propsOf() (+24 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (45): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+37 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (42): InsertedVenue, SnapshotBasemap, SnapshotNavNode, SnapshotVenue, SnapshotSource, GEOMETRY_ISSUE_CODES, IssueSeverity, geometryFindings() (+34 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (43): addYear(), currentEvents(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS (+35 more)

### Community 80 - "Community 80"
Cohesion: 0.04
Nodes (48): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+40 more)

### Community 81 - "Community 81"
Cohesion: 0.14
Nodes (41): attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, nearestOnGraph(), nearestOnOutline() (+33 more)

### Community 82 - "Community 82"
Cohesion: 0.05
Nodes (46): @types/react@catalog:, @types/react, @types/react@catalog:, @types/react@catalog:, @types/react@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog: (+38 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (39): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, PlanBackground (+31 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (37): eventPositions(), Placed, useEventMap(), featureName(), featurePosition(), featureView(), OriginView, originView() (+29 more)

### Community 85 - "Community 85"
Cohesion: 0.05
Nodes (45): tailwindcss@catalog:, @types/react-dom@catalog:, @vitejs/plugin-react@catalog:, tailwindcss, @types/react-dom, @vitejs/plugin-react, react@catalog:, devDependencies (+37 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (34): FloorPlanVersion, key(), listWithUrls(), useFloorPlans(), useUploadFloorPlan(), candidateLabels(), CandidateList(), ImageSource() (+26 more)

### Community 87 - "Community 87"
Cohesion: 0.05
Nodes (44): @indoor/map-core@workspace:*, react-router@catalog:, @tanstack/react-query@catalog:, zustand@catalog:, @indoor/map-core, react-router, @tanstack/react-query, zustand (+36 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (26): ConnectorDialogState, OriginPointDraft, areaM2(), polygonAreaM2(), ringAreaM2(), roundAreaM2(), Connector, LinearRingSchema (+18 more)

### Community 89 - "Community 89"
Cohesion: 0.05
Nodes (42): @indoor/domain, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, three@catalog:, devDependencies (+34 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (33): Block(), BLOCKS, EulaConsent(), submit(), LegalBlock, legalTextVersion(), parseLegalText(), checkNewPassword() (+25 more)

### Community 91 - "Community 91"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (21): ring(), pdfText(), pendingId(), runDue(), scheduleViaUi(), venueLocal(), SCAN_PLAN, scanPlanCorners() (+13 more)

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (27): createForUnit(), editorQueues(), featuresRetry, graphRetry, graphSaveQueue(), PropertiesPatch, retryOnStatus(), saveQueue() (+19 more)

### Community 94 - "Community 94"
Cohesion: 0.08
Nodes (25): EditorState, EMPTY_GRAPH, FeaturePatch, GRAPH_SHOWN, GRAPH_TOOLS, IDLE, isEmpty(), SaveSource (+17 more)

### Community 95 - "Community 95"
Cohesion: 0.05
Nodes (40): @playwright/test@catalog:, @playwright/test, marked, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, marked@catalog: (+32 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (34): OUTCOMES, pending, RequestResult, requestTrial(), VerifyResult, visitorUrl, en, id (+26 more)

### Community 97 - "Community 97"
Cohesion: 0.09
Nodes (36): LabelPlacement, LabelDisplay, labelDisplay(), labelPriority(), largestPolygon(), MapLabel, mapLabels(), kind (+28 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (24): public.system_settings, public.venues, app.guard_venue_slug(), venues_slug_guard, analytics_events_time, analytics_events_venue_time, app.analytics_rollup(), public.analytics_config() (+16 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (38): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:* (+30 more)

### Community 100 - "Community 100"
Cohesion: 0.12
Nodes (28): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+20 more)

### Community 101 - "Community 101"
Cohesion: 0.10
Nodes (33): resetPlacementViews, setPlacementSink, tracker, PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, beforeHide (+25 more)

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (32): expected(), LocationPageFilters, createVenueDashboardRepository(), VenueDashboardRepository, expected(), newDb(), NO_FILTERS, signIn() (+24 more)

### Community 103 - "Community 103"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 104 - "Community 104"
Cohesion: 0.10
Nodes (32): analyticsPdf(), lines(), blank(), crowdPdf(), hours(), tables(), blank(), CrowdTables() (+24 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (20): BlockEntry, createVendorClientsRepository(), createVendorRepository(), isStatus(), createVendorLicenseKeysRepository(), KeyRow, VendorLicenseKeysRepository, LifecycleRun (+12 more)

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (27): CustomField, PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital, hours (+19 more)

### Community 107 - "Community 107"
Cohesion: 0.06
Nodes (36): @indoor/ui@workspace:*, lucide-react@catalog:, react-dom@catalog:, @indoor/ui, lucide-react, react-dom, dependencies, @indoor/domain@workspace:* (+28 more)

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (18): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+10 more)

### Community 109 - "Community 109"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 110 - "Community 110"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 111 - "Community 111"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 112 - "Community 112"
Cohesion: 0.08
Nodes (21): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+13 more)

### Community 113 - "Community 113"
Cohesion: 0.09
Nodes (28): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+20 more)

### Community 114 - "Community 114"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 115 - "Community 115"
Cohesion: 0.12
Nodes (21): page, vite-plugin-pwa@catalog:, vite-plugin-pwa, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label() (+13 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (18): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine() (+10 more)

### Community 117 - "Community 117"
Cohesion: 0.06
Nodes (33): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+25 more)

### Community 118 - "Community 118"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 119 - "Community 119"
Cohesion: 0.10
Nodes (24): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+16 more)

### Community 120 - "Community 120"
Cohesion: 0.12
Nodes (26): SnapshotNavEdge, at(), FLOORS, graphOf(), at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID (+18 more)

### Community 121 - "Community 121"
Cohesion: 0.23
Nodes (28): ContrastTable(), readToken(), PreviewTable(), BackupHistory(), formatDateTime(), CheckinsDialog(), History(), ClientsTable() (+20 more)

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (29): change(), changeEdge(), checkEdgeHours(), EdgeHoursProblem, edgeOpenAtMinute(), edgesClosedAt(), joinEdges(), mergeParallelEdges() (+21 more)

### Community 123 - "Community 123"
Cohesion: 0.12
Nodes (28): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), settings, toPatch(), validate() (+20 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (27): BASEMAP_MESSAGES, orNull(), SystemFormValues, base, toPatch(), URL_MESSAGES, validate(), submit() (+19 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 126 - "Community 126"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 127 - "Community 127"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 128 - "Community 128"
Cohesion: 0.07
Nodes (30): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog: (+22 more)

### Community 129 - "Community 129"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (25): DeviceControls(), devicesKey(), useInfoPointDevices(), useReloadInfoPoints(), useRevokeDevice(), useSetPairingRequired(), useVenueSettings(), DeviceStatus() (+17 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (24): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+16 more)

### Community 132 - "Community 132"
Cohesion: 0.09
Nodes (20): public.publications, publications_one_active, public.publish_begin(), public.publish_commit(), public.publish_begin(), locations_venue_name_idx, public.search_publications(), app.enforce_publish_per_day() (+12 more)

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (22): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+14 more)

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (17): currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), addEntrance(), linkTargets(), applyEntrances(), linkEntrance() (+9 more)

### Community 137 - "Community 137"
Cohesion: 0.17
Nodes (23): fontCss(), main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document() (+15 more)

### Community 138 - "Community 138"
Cohesion: 0.09
Nodes (15): EventSave, Fixtures, base(), playlist(), PNG, setUp(), slide(), event() (+7 more)

### Community 139 - "Community 139"
Cohesion: 0.11
Nodes (21): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), customFieldInput(), IMPORT_STANDARD_COLUMNS, ImportContext, importHeader() (+13 more)

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (22): ClientsPanel(), VersionState(), EMPTY, ReleasesPanel(), todayInJakarta(), failed(), keys, useReleaseActions() (+14 more)

### Community 141 - "Community 141"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 142 - "Community 142"
Cohesion: 0.15
Nodes (21): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+13 more)

### Community 143 - "Community 143"
Cohesion: 0.11
Nodes (22): useCrowdView(), CrowdEdgeMark, crowdEdgeMarks(), crowdEdgeNear(), CrowdMarks, crowdPlaceMarks(), featurePoint(), placeFeature() (+14 more)

### Community 144 - "Community 144"
Cohesion: 0.18
Nodes (20): App(), Gate, gateKey, readGate(), AuthShell(), errorText(), FormNotice(), LoginForm() (+12 more)

### Community 145 - "Community 145"
Cohesion: 0.10
Nodes (24): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, IntegrationNameProblem (+16 more)

### Community 146 - "Community 146"
Cohesion: 0.13
Nodes (22): ApiScope, parseClosureInput(), parseLocationUpsert(), allowIp, allowKey, ApiError, ApiKeyInfo, bearer() (+14 more)

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 148 - "Community 148"
Cohesion: 0.14
Nodes (18): confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult(), roomGeometry(), SCAN_MIN_ROOM_M2 (+10 more)

### Community 149 - "Community 149"
Cohesion: 0.08
Nodes (24): dependencies, zod@catalog:, vitest@catalog:, exports, ./export, ./fixtures/*, ./license, ./license-issue (+16 more)

### Community 150 - "Community 150"
Cohesion: 0.14
Nodes (15): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, EntranceState, IDLE, isTyping() (+7 more)

### Community 151 - "Community 151"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 152 - "Community 152"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 153 - "Community 153"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 154 - "Community 154"
Cohesion: 0.14
Nodes (20): BuildingType, hoursRows(), point(), VENUE_ROW_TABLES, VenueRow, VenueRows, venueRows(), VenueRowTable (+12 more)

### Community 155 - "Community 155"
Cohesion: 0.15
Nodes (15): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+7 more)

### Community 156 - "Community 156"
Cohesion: 0.11
Nodes (10): FormState, ApiKeyInput, DeliveryFilters, IntegrationsRepository, WebhookInput, ApiKey, Webhook, WebhookDelivery (+2 more)

### Community 157 - "Community 157"
Cohesion: 0.15
Nodes (16): app.asset_in_use(), app.enforce_placement_image(), app.placement_locations_write(), app.placements_before_write(), objects_placement_image, placement_locations_location_idx, placement_locations_write, placements_before_write (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.11
Nodes (18): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+10 more)

### Community 159 - "Community 159"
Cohesion: 0.18
Nodes (18): formatDate(), LicenseDialog(), LicensePanel(), RevokeConfirm(), STATUS, todayInJakarta(), Decision, STATUS (+10 more)

### Community 160 - "Community 160"
Cohesion: 0.18
Nodes (15): ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), homeTour(), infoPointTour(), ShowSheet, venueTour(), useExplorerTour() (+7 more)

### Community 161 - "Community 161"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 162 - "Community 162"
Cohesion: 0.20
Nodes (19): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf(), num() (+11 more)

### Community 163 - "Community 163"
Cohesion: 0.14
Nodes (19): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+11 more)

### Community 164 - "Community 164"
Cohesion: 0.16
Nodes (15): gridGraph(), { performance }, at(), corridor(), edge(), node(), pathOf(), distance() (+7 more)

### Community 165 - "Community 165"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (15): NONE, NOTHING_CLOSED, useGraphStatus(), ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS (+7 more)

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (17): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES (+9 more)

### Community 168 - "Community 168"
Cohesion: 0.17
Nodes (14): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), Prefetch, PrefetchHolder, take() (+6 more)

### Community 169 - "Community 169"
Cohesion: 0.11
Nodes (15): PublishedVenue, TestVenue, Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, ALL, capture() (+7 more)

### Community 170 - "Community 170"
Cohesion: 0.18
Nodes (13): api(), idpMetadata(), removeSsoData(), SSO_DOMAIN, ssoSignIn(), ReceivedWebhook, signatureValid(), startWebhookReceiver() (+5 more)

### Community 171 - "Community 171"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 172 - "Community 172"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 173 - "Community 173"
Cohesion: 0.17
Nodes (16): ANALYTICS_TARGET_KINDS, AnalyticsKind, AnalyticsTargetKind, byCountThenId(), CrowdEdge, CrowdPeak, CrowdPlace, CrowdSummary (+8 more)

### Community 174 - "Community 174"
Cohesion: 0.13
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_KEYS (+8 more)

### Community 175 - "Community 175"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (16): FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, useTypeChoice(), change(), lostOnChange(), CustomFieldProblem, customFieldsSchema(), FIELD_LABEL_MAX (+8 more)

### Community 177 - "Community 177"
Cohesion: 0.19
Nodes (15): passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), AnalyticsSettings(), SystemInput (+7 more)

### Community 178 - "Community 178"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 179 - "Community 179"
Cohesion: 0.10
Nodes (20): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+12 more)

### Community 180 - "Community 180"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 181 - "Community 181"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 182 - "Community 182"
Cohesion: 0.19
Nodes (18): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+10 more)

### Community 183 - "Community 183"
Cohesion: 0.17
Nodes (17): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+9 more)

### Community 184 - "Community 184"
Cohesion: 0.16
Nodes (17): submit(), checkLabels(), DEFAULT_LABELS, isRecord(), LABEL_LANGUAGES, LABEL_TERMS, LabelLanguage, LabelProblems (+9 more)

### Community 185 - "Community 185"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 186 - "Community 186"
Cohesion: 0.22
Nodes (14): keyOf(), readDeviceToken(), saveDeviceToken(), PairingScreen(), submit(), DeviceAccess, useInfoPointDevice(), beat() (+6 more)

### Community 187 - "Community 187"
Cohesion: 0.13
Nodes (19): image, logging, restart, logging, aliases, depends_on, image, logging (+11 more)

### Community 188 - "Community 188"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 189 - "Community 189"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 190 - "Community 190"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 191 - "Community 191"
Cohesion: 0.16
Nodes (11): checkUnitCode(), FEATURE_KINDS, INDOOR_KINDS, KIND_SHAPE, OUTDOOR_KINDS, OUTDOOR_SUBTYPES, UNIT_CODE_MAX, LANGUAGE_CODES (+3 more)

### Community 192 - "Community 192"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 193 - "Community 193"
Cohesion: 0.17
Nodes (15): EntrancesPanel(), suggest(), meters, REASON_LABELS, SOURCE_LABELS, approve(), useLabel(), useUnlinked() (+7 more)

### Community 194 - "Community 194"
Cohesion: 0.25
Nodes (14): downloadPdf(), downloadPng(), INSTRUCTIONS, qrCard(), qrFilename(), save(), A6_PT, contentStream() (+6 more)

### Community 195 - "Community 195"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 196 - "Community 196"
Cohesion: 0.12
Nodes (17): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+9 more)

### Community 197 - "Community 197"
Cohesion: 0.21
Nodes (9): borrowTrialTemplate(), createHostedTrial(), endHostedTrial(), fillTrialForm(), HostedTrialUser, removeHostedTrial(), removeTrialRequest(), capture() (+1 more)

### Community 198 - "Community 198"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 199 - "Community 199"
Cohesion: 0.19
Nodes (15): applyGraphPatch(), edgeLengthM(), apply(), BASE, degree(), draw(), edgeList(), EMPTY (+7 more)

### Community 200 - "Community 200"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 201 - "Community 201"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 202 - "Community 202"
Cohesion: 0.15
Nodes (10): FloorValidation, useFloorValidation(), MultiPolygon, issuesByFeature(), ValidatedFeature, ValidationIssue, boundary, features (+2 more)

### Community 203 - "Community 203"
Cohesion: 0.22
Nodes (13): submit(), submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult (+5 more)

### Community 204 - "Community 204"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 205 - "Community 205"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 206 - "Community 206"
Cohesion: 0.19
Nodes (11): Db, DEMO_USERS, demoClosures(), demoEmail(), hoursFromNow(), RELEASE_NOTES, seedDemoUsers(), seedPublishHistory() (+3 more)

### Community 207 - "Community 207"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 208 - "Community 208"
Cohesion: 0.22
Nodes (12): app.event_locations_before_insert(), app.events_before_write(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at (+4 more)

### Community 210 - "Community 210"
Cohesion: 0.27
Nodes (11): articles, articleLinks(), articleTitle(), Inline, parseInline(), parseMarkdown(), plain(), slugify() (+3 more)

### Community 211 - "Community 211"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 212 - "Community 212"
Cohesion: 0.14
Nodes (5): VendorClientsRepository, VendorLicense, VendorTrialRequest, VendorClient, VendorInstallation

### Community 213 - "Community 213"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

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
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 218 - "Community 218"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 219 - "Community 219"
Cohesion: 0.15
Nodes (8): connectors, edges, graph, hall, nodes, now, options, square

### Community 220 - "Community 220"
Cohesion: 0.27
Nodes (9): createPlacementTracker(), deliver(), remember(), seen(), PLACEMENT_VIEWS_KEY, PlacementEvent, session, setup() (+1 more)

### Community 221 - "Community 221"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 222 - "Community 222"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 223 - "Community 223"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 224 - "Community 224"
Cohesion: 0.18
Nodes (10): domainGraph(), filesIn(), functionsDir, root, specifiers(), [command, ...args], env, result (+2 more)

### Community 225 - "Community 225"
Cohesion: 0.21
Nodes (10): EntranceFeature, BASE, corridor, EMPTY, FEATURES, m(), near(), point() (+2 more)

### Community 226 - "Community 226"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 227 - "Community 227"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 228 - "Community 228"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 229 - "Community 229"
Cohesion: 0.31
Nodes (5): createRouteRecorder(), RouteRecorderOptions, EDGES, setup(), AnalyticsRouteEdges

### Community 230 - "Community 230"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 231 - "Community 231"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 232 - "Community 232"
Cohesion: 0.31
Nodes (6): date, entries, ChangelogEntry, isReleaseVersion(), parseChangelog(), RELEASE_VERSION_PATTERN

### Community 233 - "Community 233"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 234 - "Community 234"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 235 - "Community 235"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 236 - "Community 236"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 237 - "Community 237"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 238 - "Community 238"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 243 - "Community 243"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 244 - "Community 244"
Cohesion: 0.33
Nodes (4): DESKTOP, openVisitor(), stored(), watchPlacementEvents()

### Community 245 - "Community 245"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 246 - "Community 246"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 247 - "Community 247"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 248 - "Community 248"
Cohesion: 0.38
Nodes (4): LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 249 - "Community 249"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 250 - "Community 250"
Cohesion: 0.29
Nodes (5): c, doomed, h, k, r

### Community 251 - "Community 251"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 252 - "Community 252"
Cohesion: 0.53
Nodes (3): EDITOR_TOUR, isEditorBusy(), idle

### Community 253 - "Community 253"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 254 - "Community 254"
Cohesion: 0.67
Nodes (4): check(), die(), say(), uji-paket.sh script

### Community 255 - "Community 255"
Cohesion: 0.47
Nodes (4): app.webhook_on_location(), app.webhook_on_locations_deleted(), locations_webhook, locations_webhook_deleted

### Community 256 - "Community 256"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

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
Nodes (5): compilerOptions, lib, types, extends, include

### Community 263 - "Community 263"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 264 - "Community 264"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 265 - "Community 265"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 266 - "Community 266"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 267 - "Community 267"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 268 - "Community 268"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-6238`, `TARGETS`, `RFC-4180`, `RFC-9562` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3366 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **97 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 54` to `Community 160`, `Community 226`, `Community 100`, `Community 4`, `Community 101`, `Community 38`, `Community 10`, `Community 14`, `Community 84`, `Community 55`, `Community 20`, `Community 87`, `Community 186`, `Community 61`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-6238`, `TARGETS` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03432707643233959 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 19` to `Community 0`, `Community 1`, `Community 130`, `Community 3`, `Community 4`, `Community 5`, `Community 2`, `Community 6`, `Community 8`, `Community 10`, `Community 11`, `Community 12`, `Community 14`, `Community 16`, `Community 18`, `Community 20`, `Community 21`, `Community 32`, `Community 34`, `Community 36`, `Community 166`, `Community 40`, `Community 168`, `Community 51`, `Community 54`, `Community 58`, `Community 186`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 70`, `Community 75`, `Community 206`, `Community 83`, `Community 84`, `Community 88`, `Community 92`, `Community 93`, `Community 101`, `Community 102`, `Community 105`, `Community 106`, `Community 108`, `Community 116`, `Community 123`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02567616300036062 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 130`, `Community 3`, `Community 4`, `Community 131`, `Community 134`, `Community 8`, `Community 10`, `Community 12`, `Community 140`, `Community 14`, `Community 15`, `Community 144`, `Community 18`, `Community 20`, `Community 21`, `Community 159`, `Community 32`, `Community 160`, `Community 37`, `Community 38`, `Community 167`, `Community 44`, `Community 177`, `Community 51`, `Community 53`, `Community 54`, `Community 183`, `Community 55`, `Community 60`, `Community 63`, `Community 193`, `Community 83`, `Community 84`, `Community 86`, `Community 96`, `Community 101`, `Community 238`, `Community 121`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02010197718352225 - nodes in this community are weakly interconnected._