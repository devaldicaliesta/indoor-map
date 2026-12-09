# Graph Report - indoor-map  (2026-12-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10628 nodes · 34805 edges · 330 communities (249 shown, 81 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 523 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `91c99abf`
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
- Community 263
- Community 264
- Community 265
- Community 266
- Community 267
- Community 268
- Community 269
- Community 272
- Community 288

## God Nodes (most connected - your core abstractions)
1. `Button()` - 386 edges
2. `VenueId` - 285 edges
3. `Input()` - 157 edges
4. `cn()` - 155 edges
5. `test` - 140 edges
6. `createRepositories()` - 126 edges
7. `FormNotice()` - 125 edges
8. `toDataError()` - 122 edges
9. `DialogHeader()` - 116 edges
10. `DialogTitle()` - 116 edges

## Surprising Connections (you probably didn't know these)
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts

## Import Cycles
- None detected.

## Communities (330 total, 81 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (131): createRepositories(), DataClient, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+123 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (170): Choice(), fileSlug(), saveBlob(), AccessGroupDialog(), AccessGroupsPanel(), DeleteAccessGroupDialog(), Open, MembersDialog() (+162 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (149): submit(), createAuthRepository(), signOut(), CODE_RULES, CodeRule, DataError, DataErrorKind, DEFAULT_MESSAGES (+141 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (140): submit(), distanceM(), SnapshotConnectorKind, SnapshotPosition, ARC_CONNECTOR, aStar(), Goal, MinHeap (+132 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (151): BrandGallery(), Section(), ContrastTable(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage() (+143 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (145): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), HomeRedirect(), INSTALLATION_MODULES (+137 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (120): InfoPointShell(), PanelMessage(), Brand(), Logo(), MapArea(), useVisitorTour(), useMediaQuery(), DESKTOP_QUERY (+112 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (137): LocationPlace, Place, SnapshotIndex, PositionSchema, hasOpeningHours(), OpeningHours, INFO_POINT_ZOOM, infoPointSnapshot() (+129 more)

### Community 8 - "Community 8"
Cohesion: 0.02
Nodes (112): Draft, move(), placeText(), UNIT_STATUS_TEXT, takenMessage(), UnitLinks(), add(), addTyped() (+104 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (124): MapLabel, ScanConfidenceLevel, DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, PITCH_3D (+116 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (36): test, TEST_CENTER, AdminShell, EditorPage, EditorTool, at(), drawUnit(), ring() (+28 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (117): EntityIcon(), ListRow(), EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents() (+109 more)

### Community 12 - "Community 12"
Cohesion: 0.02
Nodes (100): PlaceSources, floors, gu, options, radiology, square, toilet, venueId (+92 more)

### Community 13 - "Community 13"
Cohesion: 0.03
Nodes (54): ACCOUNTS, env, envFile, Fixtures, FOOTPRINT, linkUnitsToPath(), PublishedVenue, TestVenue (+46 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (103): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+95 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (101): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+93 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (107): COLUMNS, DataTableGallery(), date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES (+99 more)

### Community 17 - "Community 17"
Cohesion: 0.02
Nodes (41): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine() (+33 more)

### Community 18 - "Community 18"
Cohesion: 0.03
Nodes (85): base, snapshot, facility, index, snapshot, at(), gzipBytes(), largeVenue() (+77 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (65): CONTEXT, VENUES, ADDRESS, Collection, VENUES, AIRLINES, airportVenue(), FOOD (+57 more)

### Community 20 - "Community 20"
Cohesion: 0.03
Nodes (61): TestRouteState, SheetSnap, RouteGraphStatus, featurePosition(), ExploreContext, ExploreData, ExploreProvider(), loadSearch() (+53 more)

### Community 21 - "Community 21"
Cohesion: 0.03
Nodes (80): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+72 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (95): UnitLocation(), createForUnit(), saveQueue(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, RESULT_FILTER (+87 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (68): AccountMenu(), AppLayout(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody(), ModuleItem(), NavItem() (+60 more)

### Community 24 - "Community 24"
Cohesion: 0.02
Nodes (76): diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP, repoRoot (+68 more)

### Community 25 - "Community 25"
Cohesion: 0.03
Nodes (62): NON_RETRYABLE, queryClient, ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent (+54 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (74): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, useVenueSelection, VenueSelection, venuesKey (+66 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (39): RFC-6238, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId(), DEV_KEY, devLicenseFile() (+31 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (66): boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS, stickersPdf() (+58 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (66): OriginPointDraft, addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets (+58 more)

### Community 31 - "Community 31"
Cohesion: 0.04
Nodes (55): Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS, EDIT_COLORS (+47 more)

### Community 32 - "Community 32"
Cohesion: 0.04
Nodes (48): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName(), haversineM(), FeatureKindSchema, GeometrySchema (+40 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (65): PERMISSION_MODULE_LABELS, downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), columnIndex(), columnName(), escapeXml() (+57 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (69): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+61 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (61): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+53 more)

### Community 36 - "Community 36"
Cohesion: 0.04
Nodes (37): Page, PageQuery, ActorRow, asRecord(), AuditRepository, AuditRow, mapAuditRows(), toPerson() (+29 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (65): signedLicense(), paidLicense(), canonicalize(), isCount(), isDate(), isText(), Json, knownKeys() (+57 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (56): HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence() (+48 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (47): settings, Tables, TablesUpdate, zeroRowsError(), CategoryRow, createCategoriesRepository(), removeFile(), saveError() (+39 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (43): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+35 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (54): drawKindLabel(), drawKindValue(), OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, CommitInput(), commit(), FacilityFields(), hasHeight() (+46 more)

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (51): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+43 more)

### Community 43 - "Community 43"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (50): GraphLayer(), graphViews(), neighbourPositions(), createGraphInteractions(), onMove(), onUp(), preview(), snapped() (+42 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (54): Calibration(), GeoreferencePanel(), resize(), meters, NumberField(), commit(), parseDecimal(), FALLBACK_CENTER (+46 more)

### Community 46 - "Community 46"
Cohesion: 0.04
Nodes (41): public.installation, public.licenses, app.license_active(), public.license_install(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick() (+33 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (52): useNow(), emptyInput(), EventDialog(), EventForm(), changeRepeat(), chooseImage(), inputOf(), LocationPicker() (+44 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (48): ClosureDialog(), ClosureForm(), NO_CLOSURES, useClosureDialog, ClosurePlaces, fromVenueInput(), impactText(), offsetMs() (+40 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (52): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES, GeometryIssueCode (+44 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (47): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+39 more)

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (42): ColorField(), isColorValue(), Field(), aliasesKey(), AliasField(), PROBLEM_MESSAGES, useAliasDraft(), FacilityIconPreview() (+34 more)

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (53): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+45 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (49): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+41 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (40): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+32 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (37): hosting.vendor_actions, app.license_reminders(), app.license_reminders_sent, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations (+29 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (49): restrictedTo(), splitRestricted(), usedNodes(), snapshotGraphPath(), splitSnapshot(), hasBlockingFindings(), venueToday(), INACTIVE (+41 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (42): submit(), submit(), checkNewPassword(), COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore() (+34 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (37): candidateLabels(), CandidateList(), KIND_LABELS, Results(), ScanPanel(), useActivePlan(), useScan(), ScanPreviewLayer() (+29 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (28): LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search(), waitForMail() (+20 more)

### Community 61 - "Community 61"
Cohesion: 0.05
Nodes (4): VisitorPage, shot(), visitorSearch(), collator

### Community 62 - "Community 62"
Cohesion: 0.06
Nodes (37): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+29 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 64 - "Community 64"
Cohesion: 0.07
Nodes (32): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_for_sending() (+24 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (44): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+36 more)

### Community 66 - "Community 66"
Cohesion: 0.05
Nodes (48): lucide-react@catalog:, react-dom@catalog:, lucide-react, react-dom, lucide-react@catalog:, lucide-react@catalog:, react-dom@catalog:, dependencies (+40 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (37): ConnectorFormBody(), submit(), ConnectorDialogState, useConnectorDialog, changeKind(), CONNECTOR_KIND_LABELS, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm (+29 more)

### Community 68 - "Community 68"
Cohesion: 0.08
Nodes (29): graphSaveQueue(), EditorPatch, EditorState, EMPTY_GRAPH, FeaturePatch, GRAPH_SHOWN, GRAPH_TOOLS, IDLE (+21 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (39): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+31 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (35): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), Editor(), footprintCenter(), useActivePlan(), useFloorSelection() (+27 more)

### Community 71 - "Community 71"
Cohesion: 0.07
Nodes (36): EntranceFeature, ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents() (+28 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (33): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, PlanBackground (+25 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (17): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+9 more)

### Community 74 - "Community 74"
Cohesion: 0.08
Nodes (37): DEMO_URL, OUTCOMES, pending, postVerify(), RequestResult, requestTrial(), VerifyResult, visitorUrl (+29 more)

### Community 75 - "Community 75"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (42): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, react@catalog:, react-router@catalog:, @tanstack/react-query@catalog:, zod@catalog: (+34 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (34): geometryOf(), RouteLayer(), FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), getCamera(), prefersReducedMotion() (+26 more)

### Community 78 - "Community 78"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (37): TRIAL_FEATURES, TRIAL_MIN_DAYS, checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal(), OnPremTrialRequest (+29 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (39): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+31 more)

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (35): onPremTrialIssueRequest(), trialApprovalDaysProblem(), InviteInput, inviteScope(), Role, ROLES, activeSuperAdmin(), Caller (+27 more)

### Community 82 - "Community 82"
Cohesion: 0.05
Nodes (41): @indoor/ui@workspace:*, @indoor/third-party-notices@workspace:*, @vitejs/plugin-react@catalog:, @indoor/third-party-notices, @indoor/ui, @vitejs/plugin-react, dependencies, @indoor/domain@workspace:* (+33 more)

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (16): appServers, args, CI, projectArgs, perfEnv, tls, Violation, measure3d() (+8 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (36): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours() (+28 more)

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (34): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+26 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (25): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+17 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (38): tailwindcss@catalog:, @tailwindcss/vite@catalog:, tailwindcss, @tailwindcss/vite, tailwindcss@catalog:, @tailwindcss/vite@catalog:, dependencies, @indoor/data@workspace:* (+30 more)

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (32): FEATURE_KIND_LABELS, colorNotes(), livePreview(), empty, toBrandingFormValues(), validateBranding(), BrandingPreview(), CHIPS (+24 more)

### Community 89 - "Community 89"
Cohesion: 0.08
Nodes (26): public.system_settings, public.public_visitor_url(), app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.has_verified_totp(), app.mfa_recovery_codes, app.mfa_required_roles(), app.user_role() (+18 more)

### Community 90 - "Community 90"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (36): @types/react@catalog:, @types/react-dom@catalog:, @types/react, @types/react-dom, @types/react@catalog:, @types/react-dom@catalog:, @types/react@catalog:, dependencies (+28 more)

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (30): inVenueTime(), OUTDOOR, EventCard(), pick(), scheduleText(), LABELS, TONES, PrivacyPanel() (+22 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (29): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+21 more)

### Community 94 - "Community 94"
Cohesion: 0.09
Nodes (31): expected(), LocationPageFilters, createVenueDashboardRepository(), VenueDashboardRepository, expected(), newDb(), NO_FILTERS, signIn() (+23 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 97 - "Community 97"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 98 - "Community 98"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (18): app.log_event(), audit_events_occurred_idx, public.audit_events, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, public.search_audit_events() (+10 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (34): @biomejs/biome, typescript, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog:, @types/geojson (+26 more)

### Community 101 - "Community 101"
Cohesion: 0.15
Nodes (29): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.11
Nodes (31): ActionLimits(), CHECKIN_RESULTS, CheckInButton(), date, dateTime, LicenseContent(), LicensePage(), OpenSourceNotice() (+23 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (16): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+8 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (19): page, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice (+11 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (26): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+18 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 108 - "Community 108"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 109 - "Community 109"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 110 - "Community 110"
Cohesion: 0.12
Nodes (25): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+17 more)

### Community 111 - "Community 111"
Cohesion: 0.13
Nodes (21): public.info_points, app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota, public.user_invite_check() (+13 more)

### Community 112 - "Community 112"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 113 - "Community 113"
Cohesion: 0.09
Nodes (26): ExportResult, collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures() (+18 more)

### Community 114 - "Community 114"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 115 - "Community 115"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 116 - "Community 116"
Cohesion: 0.12
Nodes (25): cert_json(), clean(), disk_json(), disks_json(), services_json(), health-report.sh script, ask(), ask_secret() (+17 more)

### Community 117 - "Community 117"
Cohesion: 0.08
Nodes (18): public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock(), public.acquire_edit_lock(), public.publish_abort(), public.take_over_edit_lock() (+10 more)

### Community 118 - "Community 118"
Cohesion: 0.09
Nodes (18): public.publications, publications_one_active, public.publish_abort(), public.publish_begin(), public.publish_commit(), public.publish_begin(), public.publish_commit(), locations_venue_name_idx (+10 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (17): otherFloors(), floorId, instructionTemplatesKey(), useInfoPoints(), useInstructionTemplates(), useOriginPoints(), useVenueFeatures(), RouteSources (+9 more)

### Community 120 - "Community 120"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 121 - "Community 121"
Cohesion: 0.18
Nodes (20): VenueSpec, SNAPSHOT_FIELD_TYPES, airportStation, campus, custom, factoryWarehouse, hospital, hours (+12 more)

### Community 122 - "Community 122"
Cohesion: 0.21
Nodes (22): ImdfAmenityCategory, ImdfOccupantCategory, isPolygonal(), AMENITY_CATEGORY_BY_ICON, OUTDOOR_UNIT_CATEGORY, UNIT_CATEGORY_BY_KIND, VENUE_CATEGORY_BY_TYPE, builtinIcon() (+14 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (22): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+14 more)

### Community 124 - "Community 124"
Cohesion: 0.19
Nodes (21): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+13 more)

### Community 125 - "Community 125"
Cohesion: 0.10
Nodes (26): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+18 more)

### Community 126 - "Community 126"
Cohesion: 0.14
Nodes (22): hasModulePermission(), MODULE_ROLES, modulesBeyondRole(), PermissionHolder, ACTION_MODULE, ACTION_ROLES, ADMIN_ACTIONS, ADMIN_MODULES (+14 more)

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (23): app.hook_password_verification_attempt(), app.hook_password_verification_attempt(), access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module (+15 more)

### Community 128 - "Community 128"
Cohesion: 0.13
Nodes (24): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, toPatch(), validate(), submit(), mapDisplaySettingsRow() (+16 more)

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 130 - "Community 130"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 131 - "Community 131"
Cohesion: 0.16
Nodes (20): Branding, channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI (+12 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (23): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS (+15 more)

### Community 133 - "Community 133"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 134 - "Community 134"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 135 - "Community 135"
Cohesion: 0.09
Nodes (9): ModuleNav, LicenseRepository, applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, PaidFeature, LicenseLimits (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (16): EntranceField(), EntranceState, IDLE, useEntranceStore, EntrancesPanel(), suggest(), FeatureButton(), meters (+8 more)

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (21): FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, useTypeChoice(), change(), lostOnChange(), checkCustomField(), CustomField, CustomFieldProblem (+13 more)

### Community 138 - "Community 138"
Cohesion: 0.08
Nodes (24): dependencies, zod@catalog:, vitest@catalog:, exports, ./export, ./fixtures/*, ./license, ./license-issue (+16 more)

### Community 139 - "Community 139"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 140 - "Community 140"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 141 - "Community 141"
Cohesion: 0.09
Nodes (23): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, vitest@catalog:, exports, ./testing/full-venue, ./testing/large-venue, ./testing/totp (+15 more)

### Community 142 - "Community 142"
Cohesion: 0.18
Nodes (20): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf() (+12 more)

### Community 143 - "Community 143"
Cohesion: 0.13
Nodes (19): ConnectorPanel(), DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, Toggle(), count, GraphLegend(), ITEMS (+11 more)

### Community 144 - "Community 144"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 146 - "Community 146"
Cohesion: 0.13
Nodes (18): pickFile(), ICON_RASTER_PX, rasterizeIcon(), checkFacilityIconFile(), checkFacilityTypeName(), FACILITY_TYPE_NAME_MAX, FacilityIconFileCheck, FacilityIconFileProblem (+10 more)

### Community 147 - "Community 147"
Cohesion: 0.22
Nodes (17): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES (+9 more)

### Community 148 - "Community 148"
Cohesion: 0.13
Nodes (18): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, can(), ACCESS_SUBJECTS (+10 more)

### Community 149 - "Community 149"
Cohesion: 0.12
Nodes (18): AssetFolder, assetFolder(), canDeleteMedia(), EDITORS, filterMedia(), MANAGERS, MEDIA_KIND_LABELS, MEDIA_KINDS (+10 more)

### Community 150 - "Community 150"
Cohesion: 0.18
Nodes (20): canvas2d(), drawBadge(), drawGlyph(), drawPlaceholderGlyph(), FACILITY_ICON_COLORS, FACILITY_ICON_FALLBACK, FACILITY_ICON_PREFIX, FacilityIconSpec (+12 more)

### Community 151 - "Community 151"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 152 - "Community 152"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 153 - "Community 153"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 154 - "Community 154"
Cohesion: 0.17
Nodes (18): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+10 more)

### Community 155 - "Community 155"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 156 - "Community 156"
Cohesion: 0.17
Nodes (17): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+9 more)

### Community 157 - "Community 157"
Cohesion: 0.18
Nodes (16): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, BrandingProblem (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (15): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), FILTERS, InstructionsForm(), InstructionsPanel() (+7 more)

### Community 159 - "Community 159"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 160 - "Community 160"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 161 - "Community 161"
Cohesion: 0.15
Nodes (15): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_SECTORS (+7 more)

### Community 162 - "Community 162"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 163 - "Community 163"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 164 - "Community 164"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (15): Banner(), CheckinNotice(), date, LicenseNotice(), ValidityNotice(), Summary(), useCheckinOverdueSince(), useLicenseValidUntil() (+7 more)

### Community 166 - "Community 166"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 167 - "Community 167"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 168 - "Community 168"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 169 - "Community 169"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 170 - "Community 170"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 171 - "Community 171"
Cohesion: 0.13
Nodes (15): @indoor/domain, dependencies, @indoor/domain@workspace:*, vitest@catalog:, exports, vitest, license, name (+7 more)

### Community 172 - "Community 172"
Cohesion: 0.21
Nodes (8): contrastOn(), enableAutoTours(), luminance(), resetTourProgress(), TourPopover, tourProgress(), openVenue(), PHONE_EN

### Community 173 - "Community 173"
Cohesion: 0.19
Nodes (15): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRow, usagesOf(), isImageAsset() (+7 more)

### Community 174 - "Community 174"
Cohesion: 0.19
Nodes (13): DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace(), NO_DIRECTORY_FILTER, OUTDOOR_FILTER (+5 more)

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 176 - "Community 176"
Cohesion: 0.23
Nodes (9): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, notificationKindsFor(), NotificationPreferences, RECIPIENT_ROLES (+1 more)

### Community 177 - "Community 177"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 178 - "Community 178"
Cohesion: 0.21
Nodes (11): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, WrittenUnit, Polygonal (+3 more)

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (10): Db, DEMO_USERS, demoClosures(), demoEmail(), hoursFromNow(), RELEASE_NOTES, seedDemoUsers(), seedPublishHistory() (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.26
Nodes (8): areaM2(), polygonAreaM2(), ringAreaM2(), LABEL_PRIORITY, largestPolygon(), mapLabels(), DISTANCE_UNIT, EARTH_RADIUS_M

### Community 181 - "Community 181"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 182 - "Community 182"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 183 - "Community 183"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 184 - "Community 184"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 185 - "Community 185"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 186 - "Community 186"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 187 - "Community 187"
Cohesion: 0.21
Nodes (7): createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock

### Community 188 - "Community 188"
Cohesion: 0.15
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 189 - "Community 189"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 190 - "Community 190"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 191 - "Community 191"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 193 - "Community 193"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 194 - "Community 194"
Cohesion: 0.29
Nodes (7): Cell, cell(), CellQueue, centroidCell(), labelPoint(), segmentDistanceSq(), signedDistance()

### Community 195 - "Community 195"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 196 - "Community 196"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 197 - "Community 197"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 198 - "Community 198"
Cohesion: 0.25
Nodes (9): containsPoint(), cross(), doorSegment(), orientRings(), polygonsOf(), Rings, RFC-7946, pointInRing() (+1 more)

### Community 199 - "Community 199"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 200 - "Community 200"
Cohesion: 0.40
Nodes (8): A6_PT, contentStream(), fixed(), pdfString(), QrCard, qrCardPdf(), card, wrapText()

### Community 201 - "Community 201"
Cohesion: 0.22
Nodes (4): NON_RETRYABLE, queryClient, rootElement, router

### Community 202 - "Community 202"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 203 - "Community 203"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 204 - "Community 204"
Cohesion: 0.22
Nodes (5): input(), openModule(), PATHS, PNG, seedLocations()

### Community 205 - "Community 205"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 206 - "Community 206"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 207 - "Community 207"
Cohesion: 0.27
Nodes (7): PictogramKey, TemplateCategory, TemplateFacilityType, LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 208 - "Community 208"
Cohesion: 0.29
Nodes (8): areaFilter(), CLOSURE_COLOR, CLOSURE_LAYER_IDS, CLOSURE_SOURCE_ID, closureCollection(), closureLayers(), ClosureMarks, setClosureMarks()

### Community 209 - "Community 209"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 210 - "Community 210"
Cohesion: 0.38
Nodes (9): app.backup_runs, app.health_alerts, app.health_backup_result(), app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx (+1 more)

### Community 211 - "Community 211"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 212 - "Community 212"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 213 - "Community 213"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 214 - "Community 214"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 215 - "Community 215"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 216 - "Community 216"
Cohesion: 0.32
Nodes (5): base(), playlist(), PNG, setUp(), slide()

### Community 217 - "Community 217"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 218 - "Community 218"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 219 - "Community 219"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 220 - "Community 220"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 221 - "Community 221"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 222 - "Community 222"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 223 - "Community 223"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 224 - "Community 224"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 226 - "Community 226"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 227 - "Community 227"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 228 - "Community 228"
Cohesion: 0.33
Nodes (3): createVariedVenues(), specs(), VENUE_TEMPLATES

### Community 229 - "Community 229"
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 230 - "Community 230"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 231 - "Community 231"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 232 - "Community 232"
Cohesion: 0.33
Nodes (5): Point, VenueTemplateSchema, VENUE_TYPES, VenueInput, VenueInputProblem

### Community 233 - "Community 233"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 234 - "Community 234"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 235 - "Community 235"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 236 - "Community 236"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 237 - "Community 237"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 238 - "Community 238"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 239 - "Community 239"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 240 - "Community 240"
Cohesion: 0.47
Nodes (5): callerRest(), PostgrestError, restWith(), serviceRest(), toPublishError()

### Community 241 - "Community 241"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 242 - "Community 242"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 243 - "Community 243"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 244 - "Community 244"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 245 - "Community 245"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 246 - "Community 246"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 247 - "Community 247"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 248 - "Community 248"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

### Community 257 - "Community 257"
Cohesion: 0.67
Nodes (3): submit(), toggle(), normalizeModulePermissions()

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `TARGETS`, `RFC-9562`, `RFC-7946`, `RFC-6238` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3028 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **81 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VenueId` connect `Community 17` to `Community 0`, `Community 1`, `Community 2`, `Community 128`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 146`, `Community 20`, `Community 22`, `Community 25`, `Community 154`, `Community 26`, `Community 29`, `Community 158`, `Community 30`, `Community 35`, `Community 36`, `Community 39`, `Community 41`, `Community 173`, `Community 47`, `Community 48`, `Community 51`, `Community 179`, `Community 67`, `Community 68`, `Community 70`, `Community 72`, `Community 73`, `Community 204`, `Community 88`, `Community 92`, `Community 94`, `Community 104`, `Community 232`, `Community 106`, `Community 119`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `TARGETS`, `RFC-9562` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026986262280379928 - nodes in this community are weakly interconnected._
- **Why does `react-i18next` connect `Community 11` to `Community 1`, `Community 6`, `Community 42`, `Community 106`, `Community 14`, `Community 15`, `Community 23`, `Community 90`, `Community 91`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04360345536816125 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 1` to `Community 4`, `Community 5`, `Community 6`, `Community 136`, `Community 8`, `Community 11`, `Community 15`, `Community 16`, `Community 143`, `Community 147`, `Community 22`, `Community 23`, `Community 26`, `Community 154`, `Community 156`, `Community 158`, `Community 33`, `Community 34`, `Community 35`, `Community 41`, `Community 42`, `Community 45`, `Community 47`, `Community 48`, `Community 50`, `Community 51`, `Community 59`, `Community 67`, `Community 70`, `Community 72`, `Community 74`, `Community 77`, `Community 85`, `Community 88`, `Community 92`, `Community 220`, `Community 102`, `Community 106`, `Community 124`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02328548644338118 - nodes in this community are weakly interconnected._