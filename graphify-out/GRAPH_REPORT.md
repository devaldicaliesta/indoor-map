# Graph Report - indoor-map  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10490 nodes · 34076 edges · 337 communities (255 shown, 82 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 519 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2924f067`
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
- Community 261
- Community 262
- Community 263
- Community 264
- Community 265
- Community 266
- Community 267
- Community 268
- Community 269
- Community 271
- Community 272
- Community 273
- Community 274
- Community 275
- Community 276
- Community 277
- Community 280
- Community 296

## God Nodes (most connected - your core abstractions)
1. `Button()` - 369 edges
2. `VenueId` - 265 edges
3. `Input()` - 151 edges
4. `cn()` - 151 edges
5. `test` - 135 edges
6. `createRepositories()` - 124 edges
7. `toDataError()` - 122 edges
8. `FormNotice()` - 113 edges
9. `DialogHeader()` - 106 edges
10. `DialogTitle()` - 106 edges

## Surprising Connections (you probably didn't know these)
- `OriginPointDraft` --references--> `Position`  [EXTRACTED]
  apps/admin/src/features/origin-points/queries.ts → packages/domain/src/geometry.ts
- `EventSave` --references--> `EventInput`  [EXTRACTED]
  apps/admin/src/features/events/queries.ts → packages/domain/src/event.ts
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts

## Import Cycles
- None detected.

## Communities (337 total, 82 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (196): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), useVenueSelection, AliasField() (+188 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (154): createAuthRepository(), signOut(), Tables, TablesUpdate, CODE_RULES, CodeRule, DataError, DataErrorKind (+146 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (136): submit(), ClosureMarkData, haversineM(), EdgeHours, SnapshotGraph, SnapshotPosition, ARC_ACCESSIBLE, ARC_CONNECTOR (+128 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (115): RFC-6238, createRepositories(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+107 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (142): ContrastTable(), PreviewTable(), BackupHistory(), App(), Gate, gateKey, readGate(), AuthShell() (+134 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (141): UnitLocation(), chooseImage(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, RESULT_FILTER, Summary() (+133 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (127): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+119 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (130): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), DataTableGallery(), inVenueTime() (+122 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (33): test, AdminShell, EditorPage, EditorTool, at(), drawUnit(), ring(), square() (+25 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (130): at(), gzipBytes(), largeVenue(), ring(), InsertedVenue, byId(), LocationPlace, Place (+122 more)

### Community 10 - "Community 10"
Cohesion: 0.02
Nodes (85): floorId, target, settings, AuditFilters, toDisplaySettingsUpdate(), createEditLocksRepository(), acquire(), EditLocksRepository (+77 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (106): move(), Json, CategoriesRepository, CategoryRow, createCategoriesRepository(), removeFile(), uploadIcon(), isUpload() (+98 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (92): BrandGallery(), Section(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu() (+84 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (113): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+105 more)

### Community 14 - "Community 14"
Cohesion: 0.03
Nodes (103): PlanBackground, loadReference(), ReferenceLayer(), ScanPreviewLayer(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN (+95 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (72): seedPublishHistory(), envFile, VENUES, SnapshotPolygon, CONTEXT, VENUES, ADDRESS, Collection (+64 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (97): MapLabel, DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE (+89 more)

### Community 17 - "Community 17"
Cohesion: 0.02
Nodes (77): Entry, GraphChangesInput, GraphSaveQueueOptions, deferred(), setup(), venue, FormState, DataClientConfig (+69 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (43): env, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId(), DEV_KEY, devLicenseFile() (+35 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (82): useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, describe(), RouteError(), AuthLayout(), ACTIVITY_EVENTS (+74 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (85): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), ClosureMenu (+77 more)

### Community 21 - "Community 21"
Cohesion: 0.03
Nodes (76): base, snapshot, facility, index, snapshot, INFO_POINT_ZOOM, infoPointSnapshot(), DEFAULT_INSTRUCTION_TEMPLATES (+68 more)

### Community 22 - "Community 22"
Cohesion: 0.03
Nodes (34): DataClient, AccessGroupsRepository, AliasesRepository, DisplaySettingsRepository, dayStart(), EventsRepository, FeaturesRepository, InfoPointsRepository (+26 more)

### Community 23 - "Community 23"
Cohesion: 0.04
Nodes (78): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+70 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (84): loadCrowd(), crowdAreas(), useCrowdMap(), areaSpots(), arrive(), between(), blankPerson(), buildNets() (+76 more)

### Community 25 - "Community 25"
Cohesion: 0.04
Nodes (25): Fixtures, FOOTPRINT, linkUnitsToPath(), PublishedVenue, TEST_CENTER, TestVenue, unitSquare(), VisitorPage (+17 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (60): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+52 more)

### Community 27 - "Community 27"
Cohesion: 0.03
Nodes (62): page, json(), read(), results, root, DESKTOP, repoRoot, repoRoot (+54 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (55): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+47 more)

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (68): others, TimezoneSelect(), VenuePicker(), AREA_KINDS, targetKey(), TargetPicker(), FloorFields(), FloorSelect() (+60 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (69): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+61 more)

### Community 31 - "Community 31"
Cohesion: 0.04
Nodes (45): EntranceFeature, Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS (+37 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (63): ClosurePlaces, floorLabel(), impactText(), offsetMs(), targetLabel(), places, zoneParts(), flushEditor() (+55 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (57): HOSTED_TRIAL_DAYS, HostedTrialRequestInput, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+49 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (54): GraphLayer(), graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove(), onUp(), preview() (+46 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (33): ACCOUNTS, globalSetup(), capture(), shot(), capture(), shot(), input(), openModule() (+25 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (62): signedLicense(), paidLicense(), canonicalize(), fromBase64(), importLicensePublicKey(), isCount(), isDate(), isText() (+54 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 38 - "Community 38"
Cohesion: 0.10
Nodes (58): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+50 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (32): envFile, LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search() (+24 more)

### Community 40 - "Community 40"
Cohesion: 0.05
Nodes (40): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+32 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (48): RouteSources, InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), distanceM(), INSTRUCTION_ACTION_LABELS (+40 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (56): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+48 more)

### Community 43 - "Community 43"
Cohesion: 0.04
Nodes (36): app.log_event(), audit_events_occurred_idx, public.audit_events, public.system_settings, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes (+28 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (47): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+39 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (46): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+38 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (44): createVariedVenues(), specs(), VenueSpec, ENTRIES, Entry, HAYSTACKS, info(), KEY_SET (+36 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (45): currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), EdgeHoursProblem, joinEdges(), mergeParallelEdges() (+37 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (42): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+34 more)

### Community 49 - "Community 49"
Cohesion: 0.05
Nodes (55): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog: (+47 more)

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (45): PanelMessage(), VisitorShell(), closuresQuery(), useLiveClosures(), nextStep(), PrivateGate(), PrivateNoAccess(), PrivateReason (+37 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (47): RouteGraphStatus, featurePosition(), placeOfTarget(), nearestTarget(), visitorRoute(), ExploreContext, ExploreData, ExploreProvider() (+39 more)

### Community 52 - "Community 52"
Cohesion: 0.04
Nodes (53): @biomejs/biome, typescript, devDependencies, @biomejs/biome@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog:, exports (+45 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (44): useLiveEvents(), OriginChooser(), OriginRow(), OriginTapHint(), useOriginName(), AddStop(), targetOfHit(), RouteFailure (+36 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (40): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+32 more)

### Community 55 - "Community 55"
Cohesion: 0.05
Nodes (51): @indoor/data@workspace:*, @indoor/routing@workspace:*, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3 (+43 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (43): ModuleNav, ROLE_LABELS, exportMap(), MODULE_HINTS, modulePermissionSummary(), PermissionsDialog(), submit(), toggle() (+35 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (38): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+30 more)

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (39): expected(), ClosurePageFilters, ClosuresRepository, LocationPageFilters, newDb(), NO_FILTERS, PNG, signIn() (+31 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (41): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+33 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (28): drawKindLabel(), drawKindValue(), FEATURE_KIND_LABELS, OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, CommitInput(), FacilityFields(), hasHeight() (+20 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 63 - "Community 63"
Cohesion: 0.05
Nodes (21): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES (+13 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (40): createForUnit(), editorQueues(), graphSaveQueue(), PropertiesPatch, saveQueue(), SHAPE_OF, UNIT_CODE_MESSAGES, unitCodePrefix() (+32 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (31): BlockEntry, createVendorClientsRepository(), Functions, LicenseRow, NewVendorClient, NewVendorInstallation, readLicenseFile(), toLicense() (+23 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (44): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+36 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (46): EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings(), venueToday(), activeSnapshot(), activeVersion(), BlockedError (+38 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (36): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+28 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (44): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+36 more)

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (39): newLicenseId(), onPremTrialIssueRequest(), InviteInput, inviteScope(), Role, ROLES, INACTIVE, activeSuperAdmin() (+31 more)

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (34): candidateLabels(), CandidateList(), KIND_LABELS, Results(), ScanPanel(), useActivePlan(), useScan(), EMPTY (+26 more)

### Community 72 - "Community 72"
Cohesion: 0.05
Nodes (45): lucide-react@catalog:, lucide-react, lucide-react@catalog:, lucide-react@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog: (+37 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (39): currentProfileKey, EulaChoice, InstanceId(), STATE_NOTICE, TrialForm(), PASSWORD_PROBLEMS, Banner(), CheckinNotice() (+31 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (18): SheetSnap, createExploreStore(), ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+10 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (27): public.edit_locks, public.publications, publications_one_active, public.publish_begin(), public.publish_commit(), app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock() (+19 more)

### Community 76 - "Community 76"
Cohesion: 0.08
Nodes (39): ActivationRequest, TRIAL_MIN_DAYS, TRIAL_PLAN, trialDaysProblem(), checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck (+31 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (37): SnapshotNavNode, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor() (+29 more)

### Community 78 - "Community 78"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 79 - "Community 79"
Cohesion: 0.08
Nodes (25): floors, gu, options, radiology, square, toilet, venueId, submit() (+17 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (32): useVisitorTour(), useMediaQuery(), Brand(), DESKTOP_QUERY, Logo(), MapArea(), MOBILE_HEADER_PX, LanguagePicker() (+24 more)

### Community 81 - "Community 81"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (34): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+26 more)

### Community 83 - "Community 83"
Cohesion: 0.10
Nodes (33): passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), BASEMAP_MESSAGES, orNull() (+25 more)

### Community 84 - "Community 84"
Cohesion: 0.09
Nodes (18): appServers, args, CI, projectArgs, capture(), shot(), perfEnv, tls (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (26): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+18 more)

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (32): useOriginMap(), FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion(), ahead(), ORIGIN_LAYER_IDS (+24 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (20): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+12 more)

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (38): @indoor/ui@workspace:*, react-dom@catalog:, @indoor/ui, react-dom, dependencies, @indoor/domain@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:* (+30 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (30): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+22 more)

### Community 91 - "Community 91"
Cohesion: 0.10
Nodes (35): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+27 more)

### Community 92 - "Community 92"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (22): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+14 more)

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 96 - "Community 96"
Cohesion: 0.09
Nodes (32): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES, GeometryIssueCode (+24 more)

### Community 97 - "Community 97"
Cohesion: 0.06
Nodes (35): @indoor/map-core@workspace:*, @tanstack/react-query@catalog:, @indoor/map-core, @tanstack/react-query, @indoor/map-core@workspace:*, @tanstack/react-query@catalog:, dependencies, i18next@catalog: (+27 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (30): OUTDOOR, Choice(), Device, FRAMES, Preview(), previewPath(), OPTIONS, PrivacyPanel() (+22 more)

### Community 99 - "Community 99"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (26): createFacilityTypesRepository(), inUseError(), removeFile(), uploadIcon(), facilityTypeInUseMessage(), FacilityTypeRow, FacilityTypesRepository, FacilityTypeWithUsage (+18 more)

### Community 101 - "Community 101"
Cohesion: 0.10
Nodes (25): ConnectorDialogState, changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formFloorIds(), FormPlace, initialForm() (+17 more)

### Community 102 - "Community 102"
Cohesion: 0.11
Nodes (25): useVenueGraph(), NONE, NOTHING_CLOSED, otherFloors(), useGraphStatus(), featureList(), instructionTemplatesKey(), useInfoPoints() (+17 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (29): privacyPage(), requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.10
Nodes (28): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+20 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (33): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, pdfjs-dist@catalog:, react@catalog:, react-router@catalog:, zod@catalog:, zustand@catalog: (+25 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (26): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+18 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 108 - "Community 108"
Cohesion: 0.18
Nodes (25): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+17 more)

### Community 109 - "Community 109"
Cohesion: 0.09
Nodes (26): ExportResult, collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures() (+18 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 112 - "Community 112"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (26): EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section(), ShowOnMap() (+18 more)

### Community 114 - "Community 114"
Cohesion: 0.11
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 115 - "Community 115"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 116 - "Community 116"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 117 - "Community 117"
Cohesion: 0.12
Nodes (25): cert_json(), clean(), disk_json(), disks_json(), services_json(), health-report.sh script, ask(), ask_secret() (+17 more)

### Community 118 - "Community 118"
Cohesion: 0.12
Nodes (23): parseModelRef(), three@catalog:, createModelsLayer(), rebuild(), report(), placeModels(), libraryModel(), loadThreeLayer() (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 120 - "Community 120"
Cohesion: 0.08
Nodes (27): dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports, ./export (+19 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (25): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES (+17 more)

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (24): SnapshotNodeRole, FloorNet, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph (+16 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (23): app.hook_password_verification_attempt(), app.hook_password_verification_attempt(), access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module (+15 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 125 - "Community 125"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (25): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+17 more)

### Community 127 - "Community 127"
Cohesion: 0.08
Nodes (25): devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, exports, ./testing/full-venue (+17 more)

### Community 128 - "Community 128"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 129 - "Community 129"
Cohesion: 0.19
Nodes (22): Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot(), findEar(), insideTriangle() (+14 more)

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 131 - "Community 131"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (20): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf() (+12 more)

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (21): DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES, deliveriesKey, keysKey, root, useCreateApiKey() (+13 more)

### Community 134 - "Community 134"
Cohesion: 0.16
Nodes (16): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+8 more)

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 137 - "Community 137"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 138 - "Community 138"
Cohesion: 0.19
Nodes (13): vite-plugin-pwa@catalog:, vite-plugin-pwa, authorOf(), ExtraNotice, licenseOf(), Notice, NOTICES_FILE, NoticesOptions (+5 more)

### Community 139 - "Community 139"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (19): clock(), DAY_KEYS, OpenStatus(), useMinute(), weekdayIn(), EDGE_HOURS_CHECK_MS, useEdgeHours(), edgeOpenAtMinute() (+11 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (16): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+8 more)

### Community 142 - "Community 142"
Cohesion: 0.17
Nodes (16): Branding, channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI (+8 more)

### Community 143 - "Community 143"
Cohesion: 0.19
Nodes (20): canvas2d(), drawBadge(), drawGlyph(), drawPlaceholderGlyph(), FACILITY_ICON_COLORS, FACILITY_ICON_FALLBACK, facilityIconId(), fitContain() (+12 more)

### Community 144 - "Community 144"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 145 - "Community 145"
Cohesion: 0.16
Nodes (18): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+10 more)

### Community 146 - "Community 146"
Cohesion: 0.19
Nodes (19): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, toFormValues(), toPatch(), validate(), cameraSummary() (+11 more)

### Community 147 - "Community 147"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 148 - "Community 148"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 150 - "Community 150"
Cohesion: 0.15
Nodes (19): PERMISSION_MODULE_LABELS, API_COUNT_LABELS, AUDIT_TABLE_LABELS, auditFieldLabel(), auditTableLabel(), BULK_KINDS, describeAuditChange(), describeDetails() (+11 more)

### Community 151 - "Community 151"
Cohesion: 0.13
Nodes (13): EntranceState, EntrancesPanel(), suggest(), FeatureButton(), meters, REASON_LABELS, SOURCE_LABELS, SuggestionList() (+5 more)

### Community 152 - "Community 152"
Cohesion: 0.18
Nodes (14): PlaceSources, infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), OriginPointDraft, originPointsKey(), SnapError, toChanges() (+6 more)

### Community 153 - "Community 153"
Cohesion: 0.25
Nodes (16): home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES, root (+8 more)

### Community 154 - "Community 154"
Cohesion: 0.11
Nodes (19): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+11 more)

### Community 155 - "Community 155"
Cohesion: 0.12
Nodes (15): customFieldInput(), IMPORT_STANDARD_COLUMNS, ImportPlan, ImportRow, parseImportDate(), planImport(), split(), STATUS_VALUES (+7 more)

### Community 156 - "Community 156"
Cohesion: 0.19
Nodes (7): SaveState, SaveOp, SaveQueue, SaveQueueOptions, SaveStatus, deferred(), setup()

### Community 157 - "Community 157"
Cohesion: 0.12
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.18
Nodes (17): usageColumns(), UsageState, daysRemaining(), GRACE_DAYS, importTooLarge(), isQuotaFull(), LicenseNotice, licenseNotice() (+9 more)

### Community 159 - "Community 159"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 160 - "Community 160"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 161 - "Community 161"
Cohesion: 0.16
Nodes (9): areaM2(), polygonAreaM2(), ringAreaM2(), largestPolygon(), DISTANCE_UNIT, EARTH_RADIUS_M, BASE, corridor (+1 more)

### Community 162 - "Community 162"
Cohesion: 0.15
Nodes (13): BrandMarkProps, BrandSymbol(), Mark(), Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE (+5 more)

### Community 163 - "Community 163"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 164 - "Community 164"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 165 - "Community 165"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 166 - "Community 166"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 167 - "Community 167"
Cohesion: 0.19
Nodes (15): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, BrandingProblem (+7 more)

### Community 168 - "Community 168"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 169 - "Community 169"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 170 - "Community 170"
Cohesion: 0.18
Nodes (14): DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace(), NO_DIRECTORY_FILTER, OUTDOOR_FILTER (+6 more)

### Community 171 - "Community 171"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 172 - "Community 172"
Cohesion: 0.19
Nodes (14): DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), change(), Toggle(), ANCHOR_OWNERS, Facts() (+6 more)

### Community 173 - "Community 173"
Cohesion: 0.28
Nodes (13): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+5 more)

### Community 174 - "Community 174"
Cohesion: 0.29
Nodes (13): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+5 more)

### Community 175 - "Community 175"
Cohesion: 0.21
Nodes (8): contrastOn(), enableAutoTours(), luminance(), resetTourProgress(), TourPopover, tourProgress(), openVenue(), PHONE_EN

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (14): matchToken(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch, searchWords() (+6 more)

### Community 177 - "Community 177"
Cohesion: 0.16
Nodes (11): Demo(), DemoBoundary, DemoMap, DEMO_URL, OUTCOMES, pending, postVerify(), RequestResult (+3 more)

### Community 178 - "Community 178"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 179 - "Community 179"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 180 - "Community 180"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 181 - "Community 181"
Cohesion: 0.16
Nodes (6): base(), playlist(), PNG, setUp(), slide(), EventInput

### Community 182 - "Community 182"
Cohesion: 0.24
Nodes (12): mapDisplaySettingsRow(), CameraView, CameraViewSchema, COLOR_KINDS, DISPLAY_MODES, HEIGHT_KINDS, HeightSchema, isRecord() (+4 more)

### Community 183 - "Community 183"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 184 - "Community 184"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 186 - "Community 186"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 187 - "Community 187"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 188 - "Community 188"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 189 - "Community 189"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 190 - "Community 190"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 191 - "Community 191"
Cohesion: 0.21
Nodes (8): ConnectorInput, ConnectorRow, ConnectorsRepository, isDirection(), isKind(), mapConnectorRow(), row, ConnectorStop

### Community 192 - "Community 192"
Cohesion: 0.15
Nodes (3): IntegrationsRepository, ApiKey, Webhook

### Community 193 - "Community 193"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 194 - "Community 194"
Cohesion: 0.15
Nodes (10): eastGf, facilities, index, [main, east], mainGf, mainL1, mainL2, outdoor (+2 more)

### Community 195 - "Community 195"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 196 - "Community 196"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 198 - "Community 198"
Cohesion: 0.30
Nodes (10): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 200 - "Community 200"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 201 - "Community 201"
Cohesion: 0.17
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 202 - "Community 202"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 203 - "Community 203"
Cohesion: 0.30
Nodes (8): analytics_events_time, analytics_events_venue_time, app.analytics_rollup(), public.analytics_daily, public.analytics_events, public.analytics_facts(), public.analytics_ingest(), public.analytics_rollups

### Community 204 - "Community 204"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 205 - "Community 205"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 206 - "Community 206"
Cohesion: 0.24
Nodes (9): BASE, corridor, EMPTY, FEATURES, m(), near(), point(), unit() (+1 more)

### Community 207 - "Community 207"
Cohesion: 0.29
Nodes (7): app.license_reminders(), app.license_reminders_sent, app.notification_tokens, app.unsubscribe_url(), app.wants_notification(), public.notification_preferences, public.notification_unsubscribe()

### Community 208 - "Community 208"
Cohesion: 0.22
Nodes (6): app.has_module(), app.log_profile_changes(), app.require_module(), edit_locks_require_module, profiles_guard_module_permissions, profiles_log_changes

### Community 209 - "Community 209"
Cohesion: 0.33
Nodes (8): aliasesKey(), PROBLEM_MESSAGES, useAliasDraft(), ALIAS_MAX_LENGTH, ALIASES_MAX, AliasProblem, checkAliases(), normalizeAliases()

### Community 210 - "Community 210"
Cohesion: 0.31
Nodes (8): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, AUDIT_LABELS, AUDIT_MODULE_LABELS, describeAuditDetails(), exportCsv()

### Community 211 - "Community 211"
Cohesion: 0.38
Nodes (6): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName(), applyBranding()

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 215 - "Community 215"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 216 - "Community 216"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 217 - "Community 217"
Cohesion: 0.38
Nodes (9): app.backup_runs, app.health_alerts, app.health_backup_result(), app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx (+1 more)

### Community 218 - "Community 218"
Cohesion: 0.29
Nodes (7): [product, nodeModules], collectNotices(), label(), noticesOf(), packageRoot(), packageRootsIn(), renderNotices()

### Community 219 - "Community 219"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 220 - "Community 220"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 222 - "Community 222"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 223 - "Community 223"
Cohesion: 0.29
Nodes (4): NON_RETRYABLE, queryClient, rootElement, router

### Community 224 - "Community 224"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 225 - "Community 225"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 226 - "Community 226"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 227 - "Community 227"
Cohesion: 0.39
Nodes (6): app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota

### Community 228 - "Community 228"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 229 - "Community 229"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 230 - "Community 230"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 231 - "Community 231"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 232 - "Community 232"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 233 - "Community 233"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 234 - "Community 234"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 236 - "Community 236"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 237 - "Community 237"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 238 - "Community 238"
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 243 - "Community 243"
Cohesion: 0.53
Nodes (5): BrandingPreview(), CHIPS, Mark(), RouteSketch(), brandingTokens()

### Community 244 - "Community 244"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 245 - "Community 245"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 246 - "Community 246"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 247 - "Community 247"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 248 - "Community 248"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 249 - "Community 249"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 250 - "Community 250"
Cohesion: 0.33
Nodes (6): scripts, lint, perf, seed, test, typecheck

### Community 251 - "Community 251"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 254 - "Community 254"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 255 - "Community 255"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 256 - "Community 256"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-7946`, `RFC-9562`, `TARGETS`, `RFC-4180` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2997 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **82 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 45` to `Community 97`, `Community 6`, `Community 106`, `Community 12`, `Community 44`, `Community 174`, `Community 140`, `Community 80`, `Community 113`, `Community 50`, `Community 51`, `Community 53`, `Community 92`, `Community 29`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-7946`, `RFC-9562` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.0370233132623128 - nodes in this community are weakly interconnected._
- **Why does `maplibre-gl` connect `Community 34` to `Community 42`, `Community 14`, `Community 143`, `Community 16`, `Community 52`, `Community 20`, `Community 86`, `Community 118`, `Community 24`, `Community 31`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02556607962113364 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 22` to `Community 0`, `Community 1`, `Community 3`, `Community 4`, `Community 5`, `Community 134`, `Community 7`, `Community 6`, `Community 137`, `Community 10`, `Community 8`, `Community 9`, `Community 13`, `Community 14`, `Community 11`, `Community 15`, `Community 17`, `Community 146`, `Community 19`, `Community 20`, `Community 152`, `Community 25`, `Community 26`, `Community 29`, `Community 32`, `Community 161`, `Community 35`, `Community 38`, `Community 41`, `Community 44`, `Community 50`, `Community 51`, `Community 182`, `Community 58`, `Community 59`, `Community 191`, `Community 64`, `Community 65`, `Community 197`, `Community 79`, `Community 209`, `Community 87`, `Community 98`, `Community 100`, `Community 101`, `Community 102`, `Community 106`, `Community 113`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02775959860383944 - nodes in this community are weakly interconnected._