# Graph Report - indoor-map  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 11521 nodes · 37753 edges · 367 communities (271 shown, 96 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 550 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f7da9ac3`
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
- Community 293
- Community 294
- Community 295
- Community 296
- Community 299
- Community 317

## God Nodes (most connected - your core abstractions)
1. `Button()` - 419 edges
2. `VenueId` - 299 edges
3. `Input()` - 175 edges
4. `cn()` - 157 edges
5. `test` - 157 edges
6. `FormNotice()` - 144 edges
7. `createRepositories()` - 132 edges
8. `toDataError()` - 126 edges
9. `DialogHeader()` - 125 edges
10. `DialogTitle()` - 125 edges

## Surprising Connections (you probably didn't know these)
- `VenueSpec` --references--> `VenueType`  [EXTRACTED]
  e2e/support/varied-venues.ts → packages/domain/src/venue.ts
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `Devices` --references--> `VenueId`  [EXTRACTED]
  tests/perf/specs/info-points.setup.ts → packages/domain/src/ids.ts

## Import Cycles
- None detected.

## Communities (367 total, 96 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (45): Fixtures, FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, TestVenue, unitSquare(), AdminShell (+37 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (124): parseAuthRedirectError(), createRepositories(), CompositeTypes, Constants, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+116 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (155): Field(), others, TimezoneSelect(), VenuePicker(), ROLE_LABELS, AccessGroupSelect(), useAccessGroups(), AREA_KINDS (+147 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (155): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), DataTableGallery(), MODULE_TERMS (+147 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (133): FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, Draft, move(), placeText(), UNIT_STATUS_TEXT, useTypeChoice(), change() (+125 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (136): Choice(), ColorField(), isColorValue(), fileSlug(), saveBlob(), AccessGroupDialog(), AccessGroupsPanel(), DeleteAccessGroupDialog() (+128 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (142): BrandGallery(), Section(), ContrastTable(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage() (+134 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (114): createAuthRepository(), signOut(), Tables, TablesUpdate, CODE_RULES, CodeRule, DataError, DataErrorKind (+106 more)

### Community 8 - "Community 8"
Cohesion: 0.02
Nodes (77): NON_RETRYABLE, queryClient, NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS (+69 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (127): LabelFields(), change(), hasOpeningHours(), isZoom(), LABEL_PLACEMENTS, LABEL_PRIORITY_LEVELS, LABEL_ZOOM_MAX, LABEL_ZOOM_MIN (+119 more)

### Community 10 - "Community 10"
Cohesion: 0.02
Nodes (48): AnalyticsQueue, DataClient, DataClientConfig, AliasesRepository, AnalyticsConfig, AnalyticsRepository, createAnalyticsRepository(), DISABLED (+40 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (88): floors, gu, options, radiology, square, toilet, venueId, submit() (+80 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (95): PanelMessage(), VisitorShell(), data, NONE, useRestrictedGraphs(), MapPreviewPage(), PrivacyNotice(), PrivacyToggle() (+87 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (106): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+98 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (41): RFC-6238, env, envFile, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId() (+33 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (92): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+84 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (80): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, initialAuthRedirectSearch, AuthLayout(), ForgotPasswordPage() (+72 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (94): CompletenessSection(), Dashboard(), Figure(), LocationsSection(), number, OperationsSection(), PublicationSection(), Section() (+86 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (67): base, snapshot, targetOfPick(), facility, index, snapshot, useShownSnapshot(), withoutFeatures() (+59 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (64): app.check_unit_single_location(), app.on_venue_created(), app.release_units_on_permanent_close(), app.touch_updated_at(), app.user_role(), display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+56 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (77): HOSTED_TRIAL_DAYS, accepted(), claim(), logError(), NoticeRow, release(), text(), content() (+69 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (62): SheetSnap, RouteGraphStatus, featurePosition(), nearestTarget(), ExploreContext, ExploreData, ExploreProvider(), loadSearch() (+54 more)

### Community 22 - "Community 22"
Cohesion: 0.04
Nodes (83): FeatureKind, MapFeatureProperties, DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, PITCH_3D (+75 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (77): submit(), submit(), ClosureMarkData, edgesClosedAt(), SnapshotConnectorKind, SnapshotPosition, aStar(), Goal (+69 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 25 - "Community 25"
Cohesion: 0.03
Nodes (64): page, json(), read(), results, root, DESKTOP, repoRoot, repoRoot (+56 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (80): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+72 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (75): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+67 more)

### Community 28 - "Community 28"
Cohesion: 0.04
Nodes (57): public.profiles, public.system_settings, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate (+49 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (69): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+61 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (70): floorLabel(), useConnectorDialog, CONNECTOR_KIND_LABELS, ConnectorDetails(), DIRECTION_LABELS, stopNames(), useVenueFloors(), DeviceControls() (+62 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (46): AccountMenu(), Providers(), count, ISSUE_TITLES, ValidationSummary(), useExportUserData(), UserDataMenu(), rootElement (+38 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (56): vault.decrypted_secrets, public.info_points, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings (+48 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (35): appServers, args, CI, projectArgs, evidence(), exportAs(), pdfText(), download() (+27 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (58): ScanConfidenceLevel, attributed, Basemap, BASEMAP_LAYER_ID, BASEMAP_SOURCE_ID, firstLayerAfterBackground(), areaFilter(), CLOSURE_COLOR (+50 more)

### Community 35 - "Community 35"
Cohesion: 0.04
Nodes (47): NO_STATUS, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS, EDIT_COLORS (+39 more)

### Community 36 - "Community 36"
Cohesion: 0.05
Nodes (34): DataTablePage, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search(), waitForMail() (+26 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (53): public.buildings, public.floors, public.origin_points, public.publications, public.venues, publications_one_active, app.guard_outdoor_layer(), floors_guard_outdoor_layer (+45 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (62): loadReference(), ReferenceLayer(), GeoreferenceMap(), resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure (+54 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (65): AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody(), ModuleItem() (+57 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (61): useVenueSelection, venuesKey, colorNotes(), livePreview(), empty, toBrandingFormValues(), validateBranding(), BrandingPreview() (+53 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (60): download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS (+52 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (62): TrialApproval, signedLicense(), paidLicense(), canonicalize(), isCount(), isDate(), isText(), Json (+54 more)

### Community 43 - "Community 43"
Cohesion: 0.05
Nodes (45): ConnectorPanel(), ANCHOR_OWNERS, Facts(), GraphProperties(), meters(), NODE_ROLE_LABELS, drawKindLabel(), drawKindValue() (+37 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (52): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+44 more)

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (59): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+51 more)

### Community 46 - "Community 46"
Cohesion: 0.05
Nodes (54): PERMISSION_MODULE_LABELS, downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), columnIndex(), columnName(), escapeXml() (+46 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (53): change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours(), EdgeHoursProblem (+45 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (55): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+47 more)

### Community 50 - "Community 50"
Cohesion: 0.04
Nodes (52): connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp, FLOORS (+44 more)

### Community 51 - "Community 51"
Cohesion: 0.04
Nodes (41): public.installation, public.licenses, app.license_active(), public.license_install(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick() (+33 more)

### Community 52 - "Community 52"
Cohesion: 0.04
Nodes (64): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog: (+56 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (57): applyEntitlements(), hasBlockingFindings(), venueToday(), activeSnapshot(), activeVersion(), BlockedError, callerTicket(), changes() (+49 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (53): ClosureDialog(), ClosureForm(), NO_CLOSURES, useClosureDialog, ClosurePlaces, fromVenueInput(), impactText(), offsetMs() (+45 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (50): GraphLayer(), graphViews(), neighbourPositions(), createGraphInteractions(), onMove(), onUp(), preview(), snapped() (+42 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (53): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+45 more)

### Community 57 - "Community 57"
Cohesion: 0.06
Nodes (44): PlaceDisplay, PlaceField(), choose(), onKeyDown(), floorText(), KIND_ORDER, placeKey(), PlaceKind (+36 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (52): OriginPointDraft, attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+44 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (18): EditorPage, EditorTool, at(), drawUnit(), ring(), square(), unitsOn(), pad4() (+10 more)

### Community 60 - "Community 60"
Cohesion: 0.04
Nodes (58): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, react@catalog:, react-dom@catalog:, react-router@catalog:, zod@catalog: (+50 more)

### Community 61 - "Community 61"
Cohesion: 0.05
Nodes (30): Database, createInstructionTemplatesRepository(), TourProgressRepository, createTrialRepository(), TrialRepository, BlockEntry, createVendorClientsRepository(), createVendorRepository() (+22 more)

### Community 62 - "Community 62"
Cohesion: 0.06
Nodes (39): Applicant, COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore(), letters(), NewPasswordProblem (+31 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (43): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+35 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (41): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+33 more)

### Community 65 - "Community 65"
Cohesion: 0.04
Nodes (30): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+22 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (38): public.hosting_queue_next(), hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses (+30 more)

### Community 67 - "Community 67"
Cohesion: 0.15
Nodes (16): CONTEXT, VENUES, ADDRESS, Collection, VENUES, airportVenue(), VenueBuilder, campusVenue() (+8 more)

### Community 68 - "Community 68"
Cohesion: 0.05
Nodes (40): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+32 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (39): candidateLabels(), CandidateList(), ImageSource(), KIND_LABELS, Results(), ScanPanel(), ScanSource, useActivePlan() (+31 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (30): ACCOUNTS, PublishedVenue, globalSetup(), Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, capture() (+22 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (28): FormState, Page, PageQuery, ActorRow, asRecord(), AuditFilters, AuditRepository, AuditRow (+20 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (34): haversineM(), EdgeHours, SnapshotGraph, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft, ConnectorArcs, nodeDistanceM() (+26 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (49): roomGeometry(), areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES (+41 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (39): app.api_key_check(), app.api_spans(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location(), app.webhook_on_location_child() (+31 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (46): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+38 more)

### Community 76 - "Community 76"
Cohesion: 0.05
Nodes (49): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+41 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (40): newLicenseId(), onPremTrialIssueRequest(), AddInput, addProvider(), audit(), gotrueFailure(), RemoveInput, removeProvider() (+32 more)

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (39): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+31 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (38): aliasesKey(), AliasField(), PROBLEM_MESSAGES, useAliasDraft(), FacilityIconPreview(), FacilityTypeDialog(), submit(), NAME_MESSAGES (+30 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (27): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS, seenKey (+19 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (31): ACTION_ICONS, InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), DEFAULT_INSTRUCTION_TEMPLATES, INSTRUCTION_ACTION_LABELS (+23 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (36): CategoryRow, createCategoriesRepository(), removeFile(), saveError(), uploadIcon(), isUpload(), mapCategoryRow(), checkIconPng() (+28 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (20): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+12 more)

### Community 86 - "Community 86"
Cohesion: 0.06
Nodes (42): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+34 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (34): app.check_edge_same_floor(), closures_venue_period_idx, nav_edges_floor_idx, nav_edges_same_floor, nav_edges_unique_pair, nav_nodes_floor_idx, nav_nodes_geom_idx, public.closures (+26 more)

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (35): RFC-9562, isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings() (+27 more)

### Community 89 - "Community 89"
Cohesion: 0.05
Nodes (44): lucide-react@catalog:, lucide-react, lucide-react@catalog:, lucide-react@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog: (+36 more)

### Community 90 - "Community 90"
Cohesion: 0.08
Nodes (39): TRIAL_FEATURES, TRIAL_MIN_DAYS, trialDaysProblem(), checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal() (+31 more)

### Community 91 - "Community 91"
Cohesion: 0.04
Nodes (44): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+36 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (33): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, PlanBackground (+25 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (34): expected(), LocationPageFilters, createVenueDashboardRepository(), VenueDashboardRepository, newDb(), NO_FILTERS, PNG, signIn() (+26 more)

### Community 94 - "Community 94"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (21): LoginPage, contrastOn(), enableAutoTours(), luminance(), ONBOARDING_TOUR_KEY, resetTourProgress(), TourPopover, tourProgress() (+13 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (35): inVenueTime(), OUTDOOR, ChangeSummary(), PrivacyPanel(), ActiveVersion(), kilobytes(), PublishButton(), VenuePublish() (+27 more)

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (32): flushEditor(), useClosureMutations(), useClosureNetwork(), useClosurePage(), connectorsKey(), syncStop(), useConnectorMutations(), useConnectors() (+24 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (27): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+19 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (39): @indoor/domain@workspace:*, @indoor/domain, typescript, dependencies, @indoor/domain@workspace:*, devDependencies, @biomejs/biome@catalog:, typescript@catalog: (+31 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (30): InsertedVenue, SnapshotConnector, SnapshotNavEdge, SnapshotSource, AIRLINES, FOOD, RETAIL, BuildingSpec (+22 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (27): Geometry, ClosedElements, closedElements(), ClosedElementsOptions, ClosureFeature, featureNodeIds(), polygonsOf(), ClosureImpact (+19 more)

### Community 102 - "Community 102"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 103 - "Community 103"
Cohesion: 0.08
Nodes (25): Json, FeatureProps, FeatureRow, finiteNumber(), FloorFeatures, labelProps(), mapFeatureRow(), modelProps() (+17 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (23): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+15 more)

### Community 105 - "Community 105"
Cohesion: 0.09
Nodes (29): ExportRequest, ExportResult, useExportMap(), collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT (+21 more)

### Community 106 - "Community 106"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 107 - "Community 107"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 108 - "Community 108"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 109 - "Community 109"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 110 - "Community 110"
Cohesion: 0.10
Nodes (33): MapLabel, kind, LABEL_LAYER_ID, LABEL_SOURCE_ID, labelCollection(), labelProperties(), PLACEMENT, renderedLabelIds() (+25 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (26): ConnectorDialogState, changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formDraft(), formFloorIds(), FormPlace (+18 more)

### Community 112 - "Community 112"
Cohesion: 0.12
Nodes (28): createForUnit(), editorQueues(), graphSaveQueue(), pickFacilityTypeId(), PropertiesPatch, saveQueue(), SHAPE_OF, UNIT_CODE_MESSAGES (+20 more)

### Community 113 - "Community 113"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 114 - "Community 114"
Cohesion: 0.12
Nodes (29): placeOfTarget(), AddStop(), targetOfHit(), RouteFailure, routeFailure(), routeFloors(), stepTexts(), targetOfPlace() (+21 more)

### Community 115 - "Community 115"
Cohesion: 0.06
Nodes (32): hosting.insert_rows(), fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings (+24 more)

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (28): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+20 more)

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (30): distanceM(), isRouteLandmark(), NOT_LANDMARK, CONNECTOR_ACTIONS, connectorSteps(), INSTRUCTION_PLACEHOLDERS, InstructionPlaceholder, pointStep() (+22 more)

### Community 118 - "Community 118"
Cohesion: 0.10
Nodes (28): requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems, State (+20 more)

### Community 119 - "Community 119"
Cohesion: 0.07
Nodes (32): @indoor/ui@workspace:*, @tanstack/react-query@catalog:, @indoor/ui, @tanstack/react-query, @indoor/ui@workspace:*, dependencies, @indoor/data@workspace:*, @indoor/domain@workspace:* (+24 more)

### Community 120 - "Community 120"
Cohesion: 0.09
Nodes (18): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine() (+10 more)

### Community 121 - "Community 121"
Cohesion: 0.06
Nodes (33): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+25 more)

### Community 122 - "Community 122"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 123 - "Community 123"
Cohesion: 0.09
Nodes (23): EntranceFeature, ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents() (+15 more)

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (26): EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section(), ShowOnMap() (+18 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (23): fieldKeyFromLabel(), PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital, hours (+15 more)

### Community 127 - "Community 127"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (24): allHelpSlugs(), articles, HelpArticle, helpArticle(), helpContents(), sources, GlossaryArticle(), HelpPage() (+16 more)

### Community 129 - "Community 129"
Cohesion: 0.14
Nodes (26): submit(), toggle(), grantableModules(), hasModulePermission(), MODULE_ROLES, modulesBeyondRole(), normalizeModulePermissions(), PermissionHolder (+18 more)

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (18): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+10 more)

### Community 131 - "Community 131"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (23): RFC-2045, RFC-2387, addressOf(), Attachment, attachmentPart(), base64(), base64Lines(), bodyPart() (+15 more)

### Community 133 - "Community 133"
Cohesion: 0.12
Nodes (27): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS (+19 more)

### Community 134 - "Community 134"
Cohesion: 0.12
Nodes (24): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+16 more)

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (24): FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion(), appliedColors, feature(), FLOW_DASHES (+16 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (22): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+14 more)

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 139 - "Community 139"
Cohesion: 0.08
Nodes (28): @biomejs/biome, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports (+20 more)

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (25): SnapshotNavNode, SnapshotPolygon, Network, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures() (+17 more)

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (24): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+16 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (26): CONCOURSE, DRINK, FOOD, FOOTPRINT, GATES, MERCH, SERVICE, SPONSOR (+18 more)

### Community 143 - "Community 143"
Cohesion: 0.11
Nodes (15): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+7 more)

### Community 144 - "Community 144"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 145 - "Community 145"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 146 - "Community 146"
Cohesion: 0.10
Nodes (15): Functions, LicenseRow, NewVendorClient, NewVendorInstallation, readLicenseFile(), toLicense(), toTrialRequest(), TrialRow (+7 more)

### Community 147 - "Community 147"
Cohesion: 0.11
Nodes (24): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+16 more)

### Community 148 - "Community 148"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (20): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+12 more)

### Community 150 - "Community 150"
Cohesion: 0.18
Nodes (20): main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document(), escapeHtml() (+12 more)

### Community 151 - "Community 151"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 152 - "Community 152"
Cohesion: 0.17
Nodes (16): ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), homeTour(), infoPointTour(), ShowSheet, venueTour(), useExplorerTour() (+8 more)

### Community 153 - "Community 153"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 154 - "Community 154"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 155 - "Community 155"
Cohesion: 0.18
Nodes (18): channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI, applyBranding() (+10 more)

### Community 156 - "Community 156"
Cohesion: 0.12
Nodes (15): EntranceState, IDLE, EntrancesPanel(), suggest(), FeatureButton(), meters, REASON_LABELS, SOURCE_LABELS (+7 more)

### Community 157 - "Community 157"
Cohesion: 0.15
Nodes (15): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+7 more)

### Community 158 - "Community 158"
Cohesion: 0.13
Nodes (20): submit(), VENUE_TEMPLATES, VenueTemplateSchema, checkLabels(), DEFAULT_LABELS, isRecord(), LABEL_LANGUAGES, LABEL_TERMS (+12 more)

### Community 159 - "Community 159"
Cohesion: 0.22
Nodes (19): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+11 more)

### Community 160 - "Community 160"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 161 - "Community 161"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 162 - "Community 162"
Cohesion: 0.10
Nodes (8): EventSave, base(), playlist(), PNG, setUp(), slide(), FullVenue, EventInput

### Community 163 - "Community 163"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 164 - "Community 164"
Cohesion: 0.10
Nodes (21): @playwright/test@catalog:, @playwright/test, @playwright/test@catalog:, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @playwright/test@catalog:, @types/node@catalog: (+13 more)

### Community 165 - "Community 165"
Cohesion: 0.13
Nodes (18): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, APP_ROLES, ACCESS_SUBJECTS (+10 more)

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (19): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf(), num() (+11 more)

### Community 167 - "Community 167"
Cohesion: 0.18
Nodes (20): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+12 more)

### Community 168 - "Community 168"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 169 - "Community 169"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 170 - "Community 170"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 171 - "Community 171"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 172 - "Community 172"
Cohesion: 0.10
Nodes (20): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+12 more)

### Community 173 - "Community 173"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 174 - "Community 174"
Cohesion: 0.16
Nodes (17): count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS, changeCount() (+9 more)

### Community 175 - "Community 175"
Cohesion: 0.18
Nodes (16): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, BrandingProblem (+8 more)

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 177 - "Community 177"
Cohesion: 0.22
Nodes (15): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), useDocumentMeta(), PrivacyPage() (+7 more)

### Community 178 - "Community 178"
Cohesion: 0.16
Nodes (15): PAGES, root, OUTCOMES, pending, postVerify(), RequestResult, retryVerify(), VerifyResult (+7 more)

### Community 179 - "Community 179"
Cohesion: 0.13
Nodes (19): image, logging, restart, logging, aliases, depends_on, image, logging (+11 more)

### Community 180 - "Community 180"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 181 - "Community 181"
Cohesion: 0.13
Nodes (15): ENTRIES, Entry, HAYSTACKS, info(), isPictogramKey(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS (+7 more)

### Community 182 - "Community 182"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 183 - "Community 183"
Cohesion: 0.25
Nodes (15): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), EditorToolbar(), HistoryButton(), TOOLS, isTyping() (+7 more)

### Community 184 - "Community 184"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 185 - "Community 185"
Cohesion: 0.19
Nodes (16): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), settings, toFormValues(), toPatch() (+8 more)

### Community 186 - "Community 186"
Cohesion: 0.15
Nodes (11): createPublishSchedulesRepository(), PUBLISH_SCHEDULE_LIST_LIMIT, PublishSchedulesRepository, ScheduleRow, pendingSchedule(), PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus (+3 more)

### Community 187 - "Community 187"
Cohesion: 0.15
Nodes (12): BrandMarkProps, Mark(), Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH (+4 more)

### Community 188 - "Community 188"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 189 - "Community 189"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 190 - "Community 190"
Cohesion: 0.12
Nodes (17): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+9 more)

### Community 191 - "Community 191"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 192 - "Community 192"
Cohesion: 0.16
Nodes (8): polygonAreaM2(), ringAreaM2(), roundAreaM2(), DISTANCE_UNIT, EARTH_RADIUS_M, BASE, corridor, empty

### Community 193 - "Community 193"
Cohesion: 0.25
Nodes (15): matchToken(), normalizeSearchText(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch (+7 more)

### Community 194 - "Community 194"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 195 - "Community 195"
Cohesion: 0.28
Nodes (13): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+5 more)

### Community 196 - "Community 196"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 197 - "Community 197"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 199 - "Community 199"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 200 - "Community 200"
Cohesion: 0.21
Nodes (9): vault.create_secret(), vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set(), system_settings_log_changes (+1 more)

### Community 201 - "Community 201"
Cohesion: 0.25
Nodes (12): mapDisplaySettingsRow(), CameraViewSchema, COLOR_KINDS, DISPLAY_MODES, HEIGHT_KINDS, HeightSchema, isRecord(), MAX_HEIGHT_M (+4 more)

### Community 202 - "Community 202"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 203 - "Community 203"
Cohesion: 0.21
Nodes (11): hhmm(), isOpenAt(), localMinuteOfDay(), localParts(), minuteOfTime(), minutes(), OpeningHoursProblem, OpenState (+3 more)

### Community 204 - "Community 204"
Cohesion: 0.20
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 205 - "Community 205"
Cohesion: 0.26
Nodes (11): submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult, ssoMetadataProblem() (+3 more)

### Community 206 - "Community 206"
Cohesion: 0.15
Nodes (13): depends_on, image, logging, restart, volumes, condition, required, db (+5 more)

### Community 207 - "Community 207"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 208 - "Community 208"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 209 - "Community 209"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 210 - "Community 210"
Cohesion: 0.21
Nodes (7): createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock

### Community 211 - "Community 211"
Cohesion: 0.24
Nodes (8): PICTOGRAM_KEYS, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), Pictogram(), LEGACY_SHAPES, PICTOGRAM_SHAPES, PictogramPart

### Community 212 - "Community 212"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 213 - "Community 213"
Cohesion: 0.28
Nodes (11): at(), edge(), feature(), ID, node(), ORIGIN, rect(), validSource() (+3 more)

### Community 214 - "Community 214"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 215 - "Community 215"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 216 - "Community 216"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 217 - "Community 217"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 218 - "Community 218"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 219 - "Community 219"
Cohesion: 0.29
Nodes (7): Cell, cell(), CellQueue, centroidCell(), labelPoint(), segmentDistanceSq(), signedDistance()

### Community 220 - "Community 220"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 221 - "Community 221"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 222 - "Community 222"
Cohesion: 0.31
Nodes (10): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, BUSY, clientAddress(), config(), corsHeaders, ingest() (+2 more)

### Community 223 - "Community 223"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 224 - "Community 224"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 225 - "Community 225"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 226 - "Community 226"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 227 - "Community 227"
Cohesion: 0.29
Nodes (8): ConnectorInput, ConnectorRow, createConnectorsRepository(), isDirection(), isKind(), mapConnectorRow(), row, ConnectorDraft

### Community 228 - "Community 228"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 229 - "Community 229"
Cohesion: 0.36
Nodes (7): IDP_METADATA_URL, IDP_PASSWORD, SSO_DOMAIN, capture(), removeSsoData(), shot(), ssoSignIn()

### Community 230 - "Community 230"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 231 - "Community 231"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 232 - "Community 232"
Cohesion: 0.25
Nodes (8): DEFAULT_FLOOR_STACK, FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN, FloorStack, inRange(), parseFloorStack(), StackFloor

### Community 233 - "Community 233"
Cohesion: 0.22
Nodes (5): ValidatedFeature, boundary, features, FixtureFeature, issues

### Community 234 - "Community 234"
Cohesion: 0.32
Nodes (7): count, GraphLegend(), ITEMS, LegendStyle, Swatch(), VisibilityToggle(), GraphStatus

### Community 235 - "Community 235"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 236 - "Community 236"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 237 - "Community 237"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 238 - "Community 238"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 245 - "Community 245"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 247 - "Community 247"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 248 - "Community 248"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 249 - "Community 249"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 250 - "Community 250"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 251 - "Community 251"
Cohesion: 0.53
Nodes (3): EDITOR_TOUR, isEditorBusy(), idle

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (6): dependencies, @indoor/domain@workspace:*, @indoor/routing@workspace:*, react@catalog:, react-dom@catalog:, react

### Community 253 - "Community 253"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 254 - "Community 254"
Cohesion: 0.67
Nodes (4): check(), die(), say(), uji-paket.sh script

### Community 255 - "Community 255"
Cohesion: 0.53
Nodes (4): drawPlan(), multiPagePdf(), capture(), shot()

### Community 256 - "Community 256"
Cohesion: 0.33
Nodes (3): seedPublishHistory(), envFile, VENUES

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
Nodes (4): c, h, k, r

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
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 266 - "Community 266"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 267 - "Community 267"
Cohesion: 0.60
Nodes (3): GLOSSARY, GlossaryTerm, MODULE_TERMS

### Community 268 - "Community 268"
Cohesion: 0.40
Nodes (3): saveJson(), download(), userDataExportFilename()

### Community 269 - "Community 269"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 270 - "Community 270"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 271 - "Community 271"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 273 - "Community 273"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-2045`, `RFC-2387`, `RFC-6238`, `TARGETS` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3254 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **96 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 15` to `Community 98`, `Community 2`, `Community 12`, `Community 44`, `Community 114`, `Community 152`, `Community 27`, `Community 60`, `Community 125`, `Community 63`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-2045`, `RFC-2387` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.025831818373990616 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 10` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 256`, `Community 11`, `Community 12`, `Community 13`, `Community 17`, `Community 21`, `Community 27`, `Community 30`, `Community 161`, `Community 33`, `Community 36`, `Community 40`, `Community 41`, `Community 44`, `Community 49`, `Community 54`, `Community 57`, `Community 185`, `Community 186`, `Community 58`, `Community 61`, `Community 192`, `Community 70`, `Community 71`, `Community 201`, `Community 79`, `Community 81`, `Community 84`, `Community 85`, `Community 92`, `Community 93`, `Community 96`, `Community 97`, `Community 227`, `Community 103`, `Community 105`, `Community 111`, `Community 112`, `Community 116`, `Community 120`, `Community 125`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.026043050757374436 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 5` to `Community 128`, `Community 2`, `Community 3`, `Community 4`, `Community 6`, `Community 137`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 152`, `Community 26`, `Community 156`, `Community 30`, `Community 31`, `Community 159`, `Community 161`, `Community 39`, `Community 40`, `Community 43`, `Community 174`, `Community 49`, `Community 177`, `Community 178`, `Community 54`, `Community 56`, `Community 57`, `Community 69`, `Community 81`, `Community 83`, `Community 92`, `Community 96`, `Community 98`, `Community 114`, `Community 118`, `Community 125`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03646766169154229 - nodes in this community are weakly interconnected._