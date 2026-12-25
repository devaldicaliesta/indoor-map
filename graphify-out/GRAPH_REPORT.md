# Graph Report - indoor-map  (2026-12-25)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 12405 nodes · 40767 edges · 396 communities (295 shown, 101 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 645 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7d3ed911`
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
- Community 293
- Community 294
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
- Community 308
- Community 309
- Community 310
- Community 311
- Community 312
- Community 313
- Community 314
- Community 315
- Community 316
- Community 317
- Community 318
- Community 319
- Community 320
- Community 321
- Community 322
- Community 323
- Community 324
- Community 327
- Community 345

## God Nodes (most connected - your core abstractions)
1. `Button()` - 444 edges
2. `VenueId` - 320 edges
3. `Input()` - 187 edges
4. `test` - 173 edges
5. `FormNotice()` - 159 edges
6. `cn()` - 159 edges
7. `createRepositories()` - 135 edges
8. `DialogHeader()` - 131 edges
9. `DialogTitle()` - 131 edges
10. `toDataError()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `Devices` --references--> `VenueId`  [EXTRACTED]
  tests/perf/specs/info-points.setup.ts → packages/domain/src/ids.ts
- `VenueSpec` --references--> `VenueType`  [EXTRACTED]
  e2e/support/varied-venues.ts → packages/domain/src/venue.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts

## Import Cycles
- None detected.

## Communities (396 total, 101 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (210): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog() (+202 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (135): createRepositories(), DataClient, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+127 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (185): closureTargetAt(), interceptCanvasClick(), PlanBackground, ValidationOverlay(), ScanPreviewLayer(), MapLabel, ScanConfidenceLevel, BoardOptions (+177 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (49): FOOTPRINT, linkUnitsToPath(), PublishedVenue, test, TEST_CENTER, TestVenue, unitSquare(), AdminShell (+41 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (128): submit(), Tables, TablesUpdate, CODE_RULES, CodeRule, DataError, DEFAULT_MESSAGES, HTTP_RULES (+120 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (154): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), inVenueTime(), AccessGroupsPanel(), FacilityIconPreview() (+146 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (148): ContrastTable(), GapTable(), count, KINDS, PreviewTable(), toChange(), count, FindingList() (+140 more)

### Community 7 - "Community 7"
Cohesion: 0.02
Nodes (151): change(), Row, VenueEntrances(), FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN, FloorStack, inRange() (+143 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (116): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), Editor(), footprintCenter(), useActivePlan(), useStepFloor() (+108 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (107): BrandGallery(), Section(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu() (+99 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (130): useCurrentProfile(), COLUMNS, DataTableGallery(), date, DEMO_STATES, DemoState, FILTERS, FLOORS (+122 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (44): floors, gu, options, radiology, square, toilet, venueId, DisplaySettingsRepository (+36 more)

### Community 12 - "Community 12"
Cohesion: 0.03
Nodes (112): submit(), ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, createAuthRepository() (+104 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (106): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+98 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (113): UnitLocation(), chooseImage(), ACTION_LABELS, ImportDialog(), saveValid(), PLAN_COLUMNS, PlanTable(), RESULT_FILTER (+105 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (93): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), CrowdHours(), shade(), slot() (+85 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (89): submit(), submit(), SnapshotPosition, aStar(), Goal, MinHeap, SearchOptions, SearchResult (+81 more)

### Community 17 - "Community 17"
Cohesion: 0.03
Nodes (32): VisitorPage, fillIdpLogin(), idpMetadata(), removeSsoData(), SSO_DOMAIN, ssoSignIn(), createVariedVenues(), specs() (+24 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (89): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+81 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (88): data, useVenueSelection, VenueSelection, venuesKey, ActivePlan(), PlanPreview(), meters, UNIT_LABELS (+80 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (45): freshInstallation(), withoutLastAdminGuard(), currentLicenseId(), DEV_KEY, devLicenseFile(), releaseLicense(), resetCheckin(), restoreLicense() (+37 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (92): floorLabel(), impactText(), offsetMs(), places, zoneParts(), useVenueFloors(), EventCard(), pick() (+84 more)

### Community 22 - "Community 22"
Cohesion: 0.03
Nodes (74): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+66 more)

### Community 23 - "Community 23"
Cohesion: 0.03
Nodes (60): floorId, NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), DataClientConfig, DataErrorKind, AccessGroupCandidate (+52 more)

### Community 24 - "Community 24"
Cohesion: 0.03
Nodes (47): diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP, repoRoot (+39 more)

### Community 25 - "Community 25"
Cohesion: 0.03
Nodes (59): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.can_access_floor() (+51 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (52): LoginPage, InvitedUser, inviteUser(), countMails(), Mail, MailpitDetail, MailpitSummary, search() (+44 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (41): ACCOUNTS, env, envFile, globalSetup(), appServers, args, CI, projectArgs (+33 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (73): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+65 more)

### Community 29 - "Community 29"
Cohesion: 0.04
Nodes (72): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), FILTERS, InstructionsForm(), InstructionsPanel() (+64 more)

### Community 30 - "Community 30"
Cohesion: 0.04
Nodes (69): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+61 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (66): PanelMessage(), VisitorShell(), data, useSnapshot(), NONE, useRestrictedGraphs(), CLOSURE_REFRESH_MS, closuresQuery() (+58 more)

### Community 32 - "Community 32"
Cohesion: 0.04
Nodes (60): Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS, EDIT_COLORS (+52 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (69): FormPlace, BUILDINGS, FLOORS, g, venueId, useVenueGraph(), NONE, NOTHING_CLOSED (+61 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (54): ClosureMarkData, closureMarks(), knownClosures(), base, snapshot, facility, index, snapshot (+46 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (65): currentProfileKey, useAuthSync(), RequireAuth(), initialAuthRedirectHash, initialAuthRedirectSearch, AuthLayout(), ACTIVITY_EVENTS, clearActivity() (+57 more)

### Community 36 - "Community 36"
Cohesion: 0.04
Nodes (66): move(), FacilityTypesRepository, customFieldsOf(), FloorEmbed, hoursToRows(), IMAGE_EXTENSIONS, IMPORT_BATCH, LocationImages (+58 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (74): signedLicense(), paidLicense(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, canonicalize(), isCount(), isDate() (+66 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (62): vault.decrypted_secrets, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.delete_connector(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings (+54 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (57): AIRLINES, FOOD, RETAIL, BuildingSpec, BuiltBuilding, BuiltFloor, dailyHours(), FloorSpec (+49 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (49): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+41 more)

### Community 41 - "Community 41"
Cohesion: 0.05
Nodes (62): GraphLayer(), graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove(), onUp() (+54 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (60): createRateLimiter(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+52 more)

### Community 43 - "Community 43"
Cohesion: 0.04
Nodes (61): CopyField(), copyText(), EmbedPanel(), MinimapSection(), placementViewed, eventPositions(), Placed, useEventMap() (+53 more)

### Community 44 - "Community 44"
Cohesion: 0.04
Nodes (42): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+34 more)

### Community 45 - "Community 45"
Cohesion: 0.04
Nodes (34): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+26 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (61): applyEntitlements(), EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings(), venueToday(), activeSnapshot(), activeVersion() (+53 more)

### Community 47 - "Community 47"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (55): RouteGraphStatus, EDGE_HOURS_CHECK_MS, useEdgeHours(), ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES (+47 more)

### Community 49 - "Community 49"
Cohesion: 0.06
Nodes (43): public.publications, public.system_settings, public.venues, public.publish_abort(), public.publish_begin(), public.publish_commit(), public.publish_begin(), public.publish_commit() (+35 more)

### Community 50 - "Community 50"
Cohesion: 0.04
Nodes (64): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog: (+56 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (43): PlaceOption, TestRouteState, DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn() (+35 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (39): haversineM(), EdgeHours, SnapshotGraph, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft, ConnectorArcs, nodeDistanceM() (+31 more)

### Community 53 - "Community 53"
Cohesion: 0.04
Nodes (50): connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp, FLOORS (+42 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (47): submit(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+39 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (47): EditorSidebar(), ListTab, count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow() (+39 more)

### Community 56 - "Community 56"
Cohesion: 0.06
Nodes (45): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location(), app.webhook_on_location_child() (+37 more)

### Community 57 - "Community 57"
Cohesion: 0.04
Nodes (58): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, react@catalog:, react-dom@catalog:, react-router@catalog:, zod@catalog: (+50 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (48): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+40 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (51): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+43 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (33): submit(), Json, AccessGroupsRepository, AccessGroupWithMembers, FeatureProps, FeatureRow, finiteNumber(), labelProps() (+25 more)

### Community 61 - "Community 61"
Cohesion: 0.06
Nodes (41): COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore(), letters(), NewPasswordProblem, PasswordContext (+33 more)

### Community 62 - "Community 62"
Cohesion: 0.04
Nodes (29): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+21 more)

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (48): readFilter(), readTableState(), TableUrlOptions, FILTERS, OPTIONS, read(), validDate(), DataTableProps (+40 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (38): Draft, CategoriesRepository, FieldRow, LocationTypesRepository, mapFieldRow(), mapLocationTypeRow(), toFieldRow(), TypeRow (+30 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (46): AnalyticsOverview(), Change(), Range, RANGES, Ranked(), SECTIONS, Sparkbars(), Totals() (+38 more)

### Community 66 - "Community 66"
Cohesion: 0.06
Nodes (49): KeyLabeler, LANGUAGE_LABELS, useSnapshotWithGraph(), ANALYTICS_BATCH_MAX, ANALYTICS_BODY_MAX_BYTES, ANALYTICS_DEVICE_LABELS, ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS (+41 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (45): newLicenseId(), onPremTrialIssueRequest(), trialApprovalDaysProblem(), AddInput, addProvider(), audit(), gotrueFailure(), RemoveInput (+37 more)

### Community 68 - "Community 68"
Cohesion: 0.05
Nodes (40): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+32 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (35): public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active, public.vendor_client_create() (+27 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (44): PERMISSION_MODULE_LABELS, AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS (+36 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (45): Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services(), alertText() (+37 more)

### Community 72 - "Community 72"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 73 - "Community 73"
Cohesion: 0.05
Nodes (49): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+41 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (38): candidateLabels(), CandidateList(), ImageSource(), KIND_LABELS, Results(), ScanPanel(), ScanSource, useActivePlan() (+30 more)

### Community 75 - "Community 75"
Cohesion: 0.08
Nodes (42): KIND_LABEL_EN, pick(), PlacementCard(), placementSchedule(), among(), PLACEMENT_FILTERS, placementPageFilters(), PlacementReport() (+34 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (41): passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), AnalyticsSettings(), SystemInput (+33 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 78 - "Community 78"
Cohesion: 0.05
Nodes (17): AuthRepository, MfaRepository, ProfilesRepository, SsoAccount, SsoRepository, UsersRepository, UserId, LanguageCodeSchema (+9 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (46): stringList(), toLicenseKey(), jakartaDay(), ActivationCheck, ActivationRequest, checkActivationRequest(), CROCKFORD_BASE32, isLicenseKeyStatus() (+38 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (44): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+36 more)

### Community 81 - "Community 81"
Cohesion: 0.08
Nodes (40): BOARD_TEXTS, BoardLanguage, BoardTexts, buildBoardLayout(), buildStickerSheets(), fitText(), LEGEND_KINDS, rotate() (+32 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (39): embedded(), resetPlacementViews, setPlacementSink, tracker, PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE (+31 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (35): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+27 more)

### Community 85 - "Community 85"
Cohesion: 0.04
Nodes (48): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+40 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (37): useLatestSnapshot(), area, Body(), BuildingTable(), FLOOR_HEAD, FreeUnits(), m2(), OccupancySection() (+29 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (43): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+35 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (38): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+30 more)

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (39): InsertedVenue, SnapshotNavNode, SnapshotSource, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings() (+31 more)

### Community 90 - "Community 90"
Cohesion: 0.05
Nodes (44): lucide-react@catalog:, lucide-react, lucide-react@catalog:, lucide-react@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog: (+36 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (38): number, blank(), crowdPdf(), hours(), tables(), blank(), CrowdTables(), Table() (+30 more)

### Community 92 - "Community 92"
Cohesion: 0.05
Nodes (44): concurrency, cancel-in-progress, group, run, env, DOTNET_CLI_TELEMETRY_OPTOUT, ES_CREDENTIAL_ID, ES_PASSWORD (+36 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (36): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+28 more)

### Community 94 - "Community 94"
Cohesion: 0.10
Nodes (32): ClosureDialog(), NO_CLOSURES, ClosureDialogState, useClosureDialog, ClosurePlaces, targetLabel(), Closures(), FILTERS (+24 more)

### Community 95 - "Community 95"
Cohesion: 0.08
Nodes (34): geometryOf(), RouteLayer(), useTestRouteStore, FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), getCamera() (+26 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (20): FormState, Page, PageQuery, ActorRow, asRecord(), AuditRepository, AuditRow, mapAuditRows() (+12 more)

### Community 97 - "Community 97"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (35): EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section(), ShowOnMap() (+27 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (15): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), capture() (+7 more)

### Community 100 - "Community 100"
Cohesion: 0.06
Nodes (39): @indoor/domain@workspace:*, @indoor/domain, typescript, dependencies, @indoor/domain@workspace:*, devDependencies, @biomejs/biome@catalog:, typescript@catalog: (+31 more)

### Community 101 - "Community 101"
Cohesion: 0.17
Nodes (28): removeEntrancesOf(), along(), anchored(), cross(), crossing(), Draft, EMPTY_PATCH, GraphChange (+20 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (35): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours() (+27 more)

### Community 103 - "Community 103"
Cohesion: 0.12
Nodes (21): AdminTour, LABELS, seenKey, useTourStore(), ANALYTICS_TOUR, CLOSURES_TOUR, DASHBOARD_TOUR, EVENTS_TOUR (+13 more)

### Community 104 - "Community 104"
Cohesion: 0.06
Nodes (34): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+26 more)

### Community 105 - "Community 105"
Cohesion: 0.05
Nodes (38): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DB_MAX_IDLE_POOL_SIZE, GOTRUE_DB_MAX_POOL_SIZE (+30 more)

### Community 106 - "Community 106"
Cohesion: 0.10
Nodes (19): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+11 more)

### Community 107 - "Community 107"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 108 - "Community 108"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 109 - "Community 109"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 110 - "Community 110"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 111 - "Community 111"
Cohesion: 0.08
Nodes (21): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+13 more)

### Community 112 - "Community 112"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 113 - "Community 113"
Cohesion: 0.08
Nodes (31): ACCESSORIES, Accessory, BAGS, BOTTOM, BOTTOM_STYLES, BottomStyle, CROWD_PIXEL_RATIO, CrowdFrame (+23 more)

### Community 114 - "Community 114"
Cohesion: 0.10
Nodes (29): privacyPage(), requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems (+21 more)

### Community 115 - "Community 115"
Cohesion: 0.09
Nodes (17): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (29): expected(), LocationPageFilters, VenueDashboardRepository, expected(), newDb(), NO_FILTERS, signIn(), CategoryKey (+21 more)

### Community 117 - "Community 117"
Cohesion: 0.09
Nodes (30): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, duplicateCodeIssues(), GEOMETRY_ISSUE_CODES, GeometryIssueCode, GeometryValidationOptions (+22 more)

### Community 118 - "Community 118"
Cohesion: 0.18
Nodes (9): CONTEXT, VENUES, ADDRESS, Collection, VENUES, airportVenue(), VenueBuilder, campusVenue() (+1 more)

### Community 119 - "Community 119"
Cohesion: 0.18
Nodes (26): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+18 more)

### Community 120 - "Community 120"
Cohesion: 0.07
Nodes (32): @indoor/ui@workspace:*, @tanstack/react-query@catalog:, @indoor/ui, @tanstack/react-query, @indoor/ui@workspace:*, dependencies, @indoor/data@workspace:*, @indoor/domain@workspace:* (+24 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (19): page, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice (+11 more)

### Community 122 - "Community 122"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 123 - "Community 123"
Cohesion: 0.09
Nodes (26): ExportResult, collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures() (+18 more)

### Community 124 - "Community 124"
Cohesion: 0.12
Nodes (28): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), settings, toPatch(), validate() (+20 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (29): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+21 more)

### Community 127 - "Community 127"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 128 - "Community 128"
Cohesion: 0.09
Nodes (22): applyGraphPatch(), edgeLengthM(), NAV_NODE_ROLES, NavNodeRole, DISTANCE_UNIT, EARTH_RADIUS_M, apply(), BASE (+14 more)

### Community 129 - "Community 129"
Cohesion: 0.18
Nodes (22): PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital, hours, office (+14 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (27): SnapshotConnector, SnapshotNavEdge, SnapshotNodeRole, SnapshotPolygon, FloorNet, at(), CATEGORY_ID, DENSE_FLOOR (+19 more)

### Community 131 - "Community 131"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 132 - "Community 132"
Cohesion: 0.12
Nodes (27): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS (+19 more)

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 135 - "Community 135"
Cohesion: 0.08
Nodes (28): @biomejs/biome, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports (+20 more)

### Community 136 - "Community 136"
Cohesion: 0.15
Nodes (21): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+13 more)

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (24): aliasesKey(), aliasesQuery(), PROBLEM_MESSAGES, useAliasDraft(), Kind, KIND_LABELS, PROBLEM_MESSAGES, SearchGapAliasForm() (+16 more)

### Community 138 - "Community 138"
Cohesion: 0.11
Nodes (20): moveTo(), FIELD_PROBLEM_MESSAGES, useTypeChoice(), change(), lostOnChange(), rootElement, checkCustomField(), CustomField (+12 more)

### Community 139 - "Community 139"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 140 - "Community 140"
Cohesion: 0.17
Nodes (23): fontCss(), main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document() (+15 more)

### Community 141 - "Community 141"
Cohesion: 0.17
Nodes (21): allHelpSlugs(), articles, HelpArticle, helpArticle(), helpContents(), sources, articleLinks(), articleTitle() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.09
Nodes (8): InfoPointShell, Log, Paths, ConfigFile, Executable, LocalData, LogFile, WebViewData

### Community 143 - "Community 143"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 144 - "Community 144"
Cohesion: 0.13
Nodes (21): ANALYTICS_TARGET_KINDS, AnalyticsTargetKind, byCountThenId(), CrowdEdge, CrowdPeak, CrowdPlace, CrowdSummary, edgesOf() (+13 more)

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (24): roomGeometry(), checkPolygon(), Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot() (+16 more)

### Community 146 - "Community 146"
Cohesion: 0.14
Nodes (22): LabelsForm(), submit(), LANGUAGE_NAMES, VENUE_TEMPLATES, VenueTemplateSchema, checkLabels(), DEFAULT_LABELS, isRecord() (+14 more)

### Community 147 - "Community 147"
Cohesion: 0.24
Nodes (18): Assert-Admin(), Assert-Distro(), ConvertTo-LinuxPath(), Copy-WindowsScript(), Fail(), Get-DistroAddress(), Install-FirewallRule(), Invoke-Linux() (+10 more)

### Community 148 - "Community 148"
Cohesion: 0.10
Nodes (14): Fixtures, base(), playlist(), PNG, setUp(), slide(), event(), placement() (+6 more)

### Community 149 - "Community 149"
Cohesion: 0.12
Nodes (15): ring(), pdfText(), SCAN_PLAN, scanPlanCorners(), scanPlanPoint(), pdfText(), download(), evidence() (+7 more)

### Community 150 - "Community 150"
Cohesion: 0.15
Nodes (20): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+12 more)

### Community 151 - "Community 151"
Cohesion: 0.17
Nodes (17): ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), homeTour(), infoPointTour(), ShowSheet, venueTour(), useExplorerTour() (+9 more)

### Community 152 - "Community 152"
Cohesion: 0.09
Nodes (20): { chromium }, EMBLEMS, font, LOGOS, out, require, root, { chromium } (+12 more)

### Community 153 - "Community 153"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 155 - "Community 155"
Cohesion: 0.13
Nodes (16): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+8 more)

### Community 156 - "Community 156"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (16): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), Prefetch, PrefetchHolder, take() (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.15
Nodes (16): app.asset_in_use(), app.enforce_placement_image(), app.placement_locations_write(), app.placements_before_write(), objects_placement_image, placement_locations_location_idx, placement_locations_write, placements_before_write (+8 more)

### Community 159 - "Community 159"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 160 - "Community 160"
Cohesion: 0.12
Nodes (13): EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock, checkInfoPointInput(), DEFAULT_INFO_POINT_PLAYLIST, INFO_POINT_IDLE_RANGE (+5 more)

### Community 161 - "Community 161"
Cohesion: 0.21
Nodes (22): areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd(), CrowdOptions, distanceToRing() (+14 more)

### Community 162 - "Community 162"
Cohesion: 0.15
Nodes (18): Crowd, personFacing(), personFrame(), personPosition(), CROWD_LAYER_ID, CROWD_MIN_ZOOM, CROWD_SOURCE_ID, crowdCollection() (+10 more)

### Community 163 - "Community 163"
Cohesion: 0.17
Nodes (19): userHeaders(), base32Decode(), RFC-6238, totpCode(), options, setup, enrollAccounts(), login() (+11 more)

### Community 164 - "Community 164"
Cohesion: 0.16
Nodes (15): ConnectorDialogState, useConnectorDialog, ConnectorDetails(), ConnectorPanel(), DIRECTION_LABELS, stopNames(), connectorsKey(), syncStop() (+7 more)

### Community 165 - "Community 165"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 166 - "Community 166"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 167 - "Community 167"
Cohesion: 0.10
Nodes (21): @playwright/test@catalog:, @playwright/test, @playwright/test@catalog:, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @playwright/test@catalog:, @types/node@catalog: (+13 more)

### Community 168 - "Community 168"
Cohesion: 0.21
Nodes (19): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, installation(), modelOf(), num() (+11 more)

### Community 169 - "Community 169"
Cohesion: 0.18
Nodes (20): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+12 more)

### Community 170 - "Community 170"
Cohesion: 0.15
Nodes (16): LATENCY_REPORT, LOCATION, signIn(), think(), setup(), options, setup(), VUS (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 172 - "Community 172"
Cohesion: 0.14
Nodes (4): Application, App, Autostart, ConfigWindow

### Community 173 - "Community 173"
Cohesion: 0.19
Nodes (17): choose(), downloadCsvTemplate(), downloadXlsxTemplate(), readTable(), save(), slug(), columnIndex(), columnName() (+9 more)

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (15): keyOf(), readDeviceToken(), saveDeviceToken(), OnScreenKeyboard(), ROWS, PairingScreen(), submit(), DeviceAccess (+7 more)

### Community 175 - "Community 175"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 176 - "Community 176"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 177 - "Community 177"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 178 - "Community 178"
Cohesion: 0.14
Nodes (19): isBusy(), VISITOR, MAX, options, setup(), stop, analyticsLimited, assetsOf() (+11 more)

### Community 179 - "Community 179"
Cohesion: 0.13
Nodes (16): Demo(), DemoBoundary, DemoMap, DEMO_URL, OUTCOMES, pending, postVerify(), RequestResult (+8 more)

### Community 180 - "Community 180"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 181 - "Community 181"
Cohesion: 0.16
Nodes (17): slugFromName(), hoursRows(), point(), VENUE_ROW_TABLES, VenueRow, VenueRows, venueRows(), VenueRowTable (+9 more)

### Community 182 - "Community 182"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 183 - "Community 183"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 184 - "Community 184"
Cohesion: 0.15
Nodes (15): CONNECTOR_KIND_LABELS, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, formFloorIds(), levelOf(), CONNECTOR_KINDS, CONNECTOR_NAME_MAX, ConnectorFloor (+7 more)

### Community 185 - "Community 185"
Cohesion: 0.17
Nodes (17): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+9 more)

### Community 186 - "Community 186"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 188 - "Community 188"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 189 - "Community 189"
Cohesion: 0.11
Nodes (19): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+11 more)

### Community 190 - "Community 190"
Cohesion: 0.15
Nodes (15): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_SECTORS (+7 more)

### Community 191 - "Community 191"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 192 - "Community 192"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 194 - "Community 194"
Cohesion: 0.16
Nodes (7): pendingId(), runDue(), scheduleViaUi(), venueLocal(), openPublish(), DESKTOP, PLACES

### Community 195 - "Community 195"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 196 - "Community 196"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 197 - "Community 197"
Cohesion: 0.21
Nodes (12): RFC-4180, ALIAS_MAX_LENGTH, ALIASES_MAX, AliasProblem, guessDelimiter(), neutralizeCsvFormula(), parseCsv(), toCsv() (+4 more)

### Community 198 - "Community 198"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 199 - "Community 199"
Cohesion: 0.19
Nodes (12): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+4 more)

### Community 200 - "Community 200"
Cohesion: 0.25
Nodes (15): matchToken(), normalizeSearchText(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch (+7 more)

### Community 201 - "Community 201"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 202 - "Community 202"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 203 - "Community 203"
Cohesion: 0.32
Nodes (12): home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES, root (+4 more)

### Community 204 - "Community 204"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 205 - "Community 205"
Cohesion: 0.17
Nodes (9): PUBLISH_SCHEDULE_LIST_LIMIT, PublishSchedulesRepository, ScheduleRow, PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus, SCHEDULE_MAX_AHEAD_DAYS, SCHEDULE_NOTES_MAX (+1 more)

### Community 206 - "Community 206"
Cohesion: 0.30
Nodes (15): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+7 more)

### Community 207 - "Community 207"
Cohesion: 0.26
Nodes (11): public.info_points, app.log_info_point(), info_point_pairing_codes_point_idx, info_points_audit, public.create_info_point_pairing_code(), public.info_point_devices, public.info_point_heartbeat(), public.info_point_pairing_codes (+3 more)

### Community 208 - "Community 208"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 210 - "Community 210"
Cohesion: 0.19
Nodes (11): Db, DEMO_USERS, demoClosures(), demoEmail(), DemoUser, hoursFromNow(), RELEASE_NOTES, seedDemoUsers() (+3 more)

### Community 211 - "Community 211"
Cohesion: 0.23
Nodes (13): daysRemaining(), GRACE_DAYS, importTooLarge(), LicenseNotice, licenseNotice(), LIMIT_KINDS, LIMIT_LABELS, LimitKind (+5 more)

### Community 212 - "Community 212"
Cohesion: 0.22
Nodes (12): app.event_locations_before_insert(), app.events_before_write(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at (+4 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (4): InfoPointShell.Core, InfoPointShell.Core.Tests, ShellExitCode, CommandLineTests

### Community 214 - "Community 214"
Cohesion: 0.30
Nodes (3): RestartPolicy, Watchdog, RestartPolicyTests

### Community 215 - "Community 215"
Cohesion: 0.21
Nodes (9): vault.create_secret(), vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set(), system_settings_log_changes (+1 more)

### Community 216 - "Community 216"
Cohesion: 0.20
Nodes (9): ConnectorInput, ConnectorRow, ConnectorsRepository, isDirection(), isKind(), mapConnectorRow(), row, ConnectorDraft (+1 more)

### Community 217 - "Community 217"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 218 - "Community 218"
Cohesion: 0.26
Nodes (11): submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult, ssoMetadataProblem() (+3 more)

### Community 219 - "Community 219"
Cohesion: 0.15
Nodes (12): image, restart, name, services, cad, volumes, caddy-config, caddy-data (+4 more)

### Community 220 - "Community 220"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 221 - "Community 221"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 222 - "Community 222"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 223 - "Community 223"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 224 - "Community 224"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 225 - "Community 225"
Cohesion: 0.24
Nodes (8): PICTOGRAM_KEYS, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), Pictogram(), LEGACY_SHAPES, PICTOGRAM_SHAPES, PictogramPart

### Community 226 - "Community 226"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 227 - "Community 227"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 228 - "Community 228"
Cohesion: 0.38
Nodes (10): infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), originPointsKey(), SnapError, toChanges(), useOriginPoints(), useRemoveOriginPoint() (+2 more)

### Community 229 - "Community 229"
Cohesion: 0.44
Nodes (11): placementClicked, Banner(), Header(), SponsorRow(), useOpenTarget(), useTargetLocation(), useText(), useViewed() (+3 more)

### Community 230 - "Community 230"
Cohesion: 0.27
Nodes (9): createPlacementTracker(), deliver(), remember(), seen(), PLACEMENT_VIEWS_KEY, PlacementEvent, session, setup() (+1 more)

### Community 231 - "Community 231"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 232 - "Community 232"
Cohesion: 0.30
Nodes (7): borrowTrialTemplate(), createHostedTrial(), endHostedTrial(), fillTrialForm(), HostedTrialUser, removeHostedTrial(), removeTrialRequest()

### Community 233 - "Community 233"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 234 - "Community 234"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 235 - "Community 235"
Cohesion: 0.17
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 236 - "Community 236"
Cohesion: 0.21
Nodes (10): EntranceFeature, BASE, corridor, EMPTY, FEATURES, m(), near(), point() (+2 more)

### Community 237 - "Community 237"
Cohesion: 0.20
Nodes (7): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, HELP_TOUR, ONBOARDING_TOUR

### Community 238 - "Community 238"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 239 - "Community 239"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (11): healthcheck, image, restart, volumes, healthcheck, interval, retries, test (+3 more)

### Community 241 - "Community 241"
Cohesion: 0.20
Nodes (8): CommandLine, ShellMode, Configure, Help, InstallAutostart, RemoveAutostart, Show, Watchdog

### Community 242 - "Community 242"
Cohesion: 0.35
Nodes (9): BRANDING_KEYS, checkBranding(), EMPTY_BRANDING, isRecord(), MAX_DISPLAY_NAME_LENGTH, nameLength(), parseBranding(), tidyName() (+1 more)

### Community 243 - "Community 243"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 244 - "Community 244"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 245 - "Community 245"
Cohesion: 0.31
Nodes (5): createRouteRecorder(), RouteRecorderOptions, EDGES, setup(), AnalyticsRouteEdges

### Community 246 - "Community 246"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 247 - "Community 247"
Cohesion: 0.31
Nodes (6): api(), ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 248 - "Community 248"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 249 - "Community 249"
Cohesion: 0.36
Nodes (4): retryOnStatus(), AutoRetry, isTransient(), retryDelay()

### Community 251 - "Community 251"
Cohesion: 0.31
Nodes (6): date, entries, ChangelogEntry, isReleaseVersion(), parseChangelog(), RELEASE_VERSION_PATTERN

### Community 252 - "Community 252"
Cohesion: 0.42
Nodes (5): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName()

### Community 253 - "Community 253"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 255 - "Community 255"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 256 - "Community 256"
Cohesion: 0.33
Nodes (6): TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, CONTEXT, DEMO_BY_SLUG

### Community 257 - "Community 257"
Cohesion: 0.22
Nodes (6): NORMAL_THRESHOLDS, options, SCANS, device(), heartbeat(), infoPoint()

### Community 258 - "Community 258"
Cohesion: 0.33
Nodes (8): accepted, flood(), form(), honeypot(), limited, options, post(), rejected

### Community 259 - "Community 259"
Cohesion: 0.32
Nodes (7): loadCrowd(), CrowdPerson, seededRandom(), CROWD_FRAMES, CrowdFacing, CrowdLook, uniqueLooks()

### Community 260 - "Community 260"
Cohesion: 0.36
Nodes (5): net10.0, Microsoft.NET.Sdk, net10.0-windows, Microsoft.Web.WebView2 (1.0.4402.50), xunit.v3 (4.0.4)

### Community 261 - "Community 261"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 262 - "Community 262"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 263 - "Community 263"
Cohesion: 0.25
Nodes (7): LinearRingSchema, MultiPolygon, MultiPolygonSchema, PointSchema, PolygonCoordinatesSchema, PolygonSchema, PositionSchema

### Community 264 - "Community 264"
Cohesion: 0.29
Nodes (6): EXTENSION_BY_MIME, ImageFileCheck, ImageFileProblem, ImageMime, MAX_IMAGE_BYTES, MIME_BY_EXTENSION

### Community 265 - "Community 265"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 266 - "Community 266"
Cohesion: 0.43
Nodes (5): submit(), checkVenueInput(), confirmsVenueDeletion(), parseLatLng(), VenueInputProblem

### Community 267 - "Community 267"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 268 - "Community 268"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 269 - "Community 269"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 270 - "Community 270"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 271 - "Community 271"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 272 - "Community 272"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 273 - "Community 273"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 275 - "Community 275"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 276 - "Community 276"
Cohesion: 0.67
Nodes (5): check(), check_return(), die(), say(), uji-paket.sh script

### Community 277 - "Community 277"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 278 - "Community 278"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 279 - "Community 279"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 280 - "Community 280"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 281 - "Community 281"
Cohesion: 0.29
Nodes (5): c, doomed, h, k, r

### Community 282 - "Community 282"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 283 - "Community 283"
Cohesion: 0.33
Nodes (6): dependencies, @indoor/domain@workspace:*, @indoor/routing@workspace:*, react@catalog:, react-dom@catalog:, react

### Community 284 - "Community 284"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 286 - "Community 286"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

### Community 287 - "Community 287"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 288 - "Community 288"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 289 - "Community 289"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 290 - "Community 290"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 291 - "Community 291"
Cohesion: 0.33
Nodes (5): [command, ...args], env, result, root, supabase

### Community 292 - "Community 292"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 293 - "Community 293"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 294 - "Community 294"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 295 - "Community 295"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 296 - "Community 296"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 297 - "Community 297"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 298 - "Community 298"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 299 - "Community 299"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 301 - "Community 301"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **24 isolated node(s):** `RFC-7946`, `RFC-7946`, `ConfigFile`, `Executable`, `LocalData` (+19 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3490 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **101 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 151` to `Community 98`, `Community 229`, `Community 7`, `Community 9`, `Community 43`, `Community 45`, `Community 13`, `Community 15`, `Community 174`, `Community 18`, `Community 83`, `Community 84`, `Community 57`, `Community 28`, `Community 31`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-7946`, `ConfigFile` to the rest of the system?**
  _24 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03604743083003953 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 5`, `Community 6`, `Community 8`, `Community 9`, `Community 10`, `Community 137`, `Community 14`, `Community 15`, `Community 270`, `Community 146`, `Community 19`, `Community 18`, `Community 21`, `Community 151`, `Community 28`, `Community 29`, `Community 31`, `Community 33`, `Community 35`, `Community 164`, `Community 165`, `Community 43`, `Community 51`, `Community 179`, `Community 55`, `Community 185`, `Community 59`, `Community 63`, `Community 65`, `Community 70`, `Community 71`, `Community 74`, `Community 75`, `Community 76`, `Community 203`, `Community 83`, `Community 84`, `Community 86`, `Community 94`, `Community 95`, `Community 98`, `Community 229`, `Community 114`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02423412757140743 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 11` to `Community 0`, `Community 1`, `Community 128`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 8`, `Community 137`, `Community 10`, `Community 9`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 266`, `Community 146`, `Community 19`, `Community 21`, `Community 149`, `Community 23`, `Community 22`, `Community 24`, `Community 27`, `Community 28`, `Community 29`, `Community 157`, `Community 31`, `Community 160`, `Community 33`, `Community 164`, `Community 36`, `Community 43`, `Community 174`, `Community 54`, `Community 55`, `Community 60`, `Community 64`, `Community 65`, `Community 66`, `Community 194`, `Community 75`, `Community 205`, `Community 210`, `Community 83`, `Community 86`, `Community 216`, `Community 93`, `Community 94`, `Community 96`, `Community 98`, `Community 228`, `Community 106`, `Community 115`, `Community 116`, `Community 124`, `Community 126`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.021758116574900323 - nodes in this community are weakly interconnected._