# Graph Report - indoor-map  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 11886 nodes · 39138 edges · 371 communities (275 shown, 96 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 565 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e1941e41`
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
- Community 303
- Community 321

## God Nodes (most connected - your core abstractions)
1. `Button()` - 432 edges
2. `VenueId` - 312 edges
3. `Input()` - 181 edges
4. `test` - 162 edges
5. `cn()` - 159 edges
6. `FormNotice()` - 153 edges
7. `createRepositories()` - 135 edges
8. `toDataError()` - 131 edges
9. `DialogHeader()` - 129 edges
10. `DialogTitle()` - 129 edges

## Surprising Connections (you probably didn't know these)
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `VenueSpec` --references--> `VenueType`  [EXTRACTED]
  e2e/support/varied-venues.ts → packages/domain/src/venue.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `Devices` --references--> `VenueId`  [EXTRACTED]
  tests/perf/specs/info-points.setup.ts → packages/domain/src/ids.ts

## Import Cycles
- None detected.

## Communities (371 total, 96 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (182): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), submit() (+174 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (138): createRepositories(), DataClient, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+130 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (171): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), MODULE_TERMS, useModuleLabel() (+163 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (48): FOOTPRINT, linkUnitsToPath(), PublishedVenue, test, TEST_CENTER, TestVenue, unitSquare(), AdminShell (+40 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (130): floors, gu, options, radiology, square, toilet, venueId, Draft (+122 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (149): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+141 more)

### Community 6 - "Community 6"
Cohesion: 0.02
Nodes (127): createAuthRepository(), signOut(), Json, Tables, TablesUpdate, DataError, toDataError(), fromFunctionError() (+119 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (126): submit(), submit(), haversineM(), SnapshotPosition, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft, ConnectorArcs (+118 more)

### Community 8 - "Community 8"
Cohesion: 0.02
Nodes (108): retryDelay(), NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError() (+100 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (118): InfoPointShell(), PanelMessage(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery() (+110 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (135): ContrastTable(), PreviewTable(), BackupHistory(), App(), Gate, gateKey, readGate(), AuthShell() (+127 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (100): BrandGallery(), DataTableGallery(), Section(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage() (+92 more)

### Community 12 - "Community 12"
Cohesion: 0.03
Nodes (126): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+118 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (120): useFloorSelection(), FacilityIconPreview(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, RESULT_FILTER, Summary() (+112 more)

### Community 14 - "Community 14"
Cohesion: 0.03
Nodes (100): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, initialAuthRedirectSearch, describe(), RouteError() (+92 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (106): EntityIcon(), ListRow(), data, NONE, EventDetail(), EventList(), EventRow(), KindBadge() (+98 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (57): ACCOUNTS, env, envFile, globalSetup(), InvitedUser, inviteUser(), Mail, MailpitDetail (+49 more)

### Community 17 - "Community 17"
Cohesion: 0.03
Nodes (44): Entry, GraphSaveQueueOptions, deferred(), setup(), venue, PlacementSave, settings, VenueBasics (+36 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (103): AnalyticsOverview(), Range, RANGES, Ranked(), SECTIONS, Sparkbars(), Totals(), TrendTable() (+95 more)

### Community 19 - "Community 19"
Cohesion: 0.03
Nodes (97): english(), locationDescription(), byId(), LocationPlace, Place, FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN (+89 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (40): RFC-6238, currentLicenseId(), DEV_KEY, devLicenseFile(), releaseLicense(), resetCheckin(), restoreLicense(), runScheduledCheckin() (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (84): loadCrowd(), crowdAreas(), useCrowdMap(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson() (+76 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (60): app.check_edge_same_floor(), app.check_unit_single_location(), app.release_units_on_permanent_close(), app.touch_updated_at(), app.user_role(), display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+52 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (68): public.system_settings, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings, public.account_notices (+60 more)

### Community 24 - "Community 24"
Cohesion: 0.04
Nodes (47): PlaceOption, TestRouteState, SheetSnap, RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch() (+39 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (76): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+68 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (71): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+63 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (56): NO_STATUS, Geometry, COORDINATE_DECIMALS, createFeatureEditor(), onClick(), drawStyles(), EditableFeature, editableFlags() (+48 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (67): GraphChangesInput, mergeParallelEdges(), addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside() (+59 more)

### Community 29 - "Community 29"
Cohesion: 0.03
Nodes (47): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+39 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (66): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), targetKey(), TargetPicker(), FloorFields() (+58 more)

### Community 31 - "Community 31"
Cohesion: 0.04
Nodes (55): submit(), FloorFeatures, FloorPlanRow, FloorPlansRepository, FloorPlanUpload, isCorners(), mapFloorPlanRow(), MIME_OF (+47 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (73): signedLicense(), paidLicense(), canonicalize(), fromBase64(), isCount(), isDate(), isText(), Json (+65 more)

### Community 33 - "Community 33"
Cohesion: 0.04
Nodes (63): PolygonSchema, DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, EDIT_COLORS, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR (+55 more)

### Community 34 - "Community 34"
Cohesion: 0.04
Nodes (49): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.can_access_floor() (+41 more)

### Community 35 - "Community 35"
Cohesion: 0.03
Nodes (77): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react-dom@catalog:, typescript@catalog: (+69 more)

### Community 36 - "Community 36"
Cohesion: 0.05
Nodes (56): app.on_venue_created(), public.buildings, public.display_settings, public.floors, public.info_points, public.instruction_templates, public.origin_points, public.publications (+48 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (67): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+59 more)

### Community 38 - "Community 38"
Cohesion: 0.04
Nodes (14): VisitorPage, createVariedVenues(), specs(), VenueSpec, shot(), visitorSearch(), organicTitles(), PNG (+6 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (65): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, restrictedTo(), splitRestricted(), usedNodes(), hasBlockingFindings() (+57 more)

### Community 40 - "Community 40"
Cohesion: 0.05
Nodes (50): change(), base, snapshot, facility, index, snapshot, labelProps(), at() (+42 more)

### Community 41 - "Community 41"
Cohesion: 0.05
Nodes (57): PlanBackground, FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), CrowdOptions, Corners, areaFilter() (+49 more)

### Community 42 - "Community 42"
Cohesion: 0.04
Nodes (37): floorId, saveJson(), download(), createNotificationsRepository(), NotificationsRepository, createVenueDashboardRepository(), VenueDashboardRepository, seed (+29 more)

### Community 43 - "Community 43"
Cohesion: 0.04
Nodes (34): target, Page, PageQuery, ActorRow, asRecord(), AuditFilters, AuditRepository, AuditRow (+26 more)

### Community 44 - "Community 44"
Cohesion: 0.04
Nodes (44): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+36 more)

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (62): VenueEntrances(), inRange(), parseFloorStack(), hasOpeningHours(), OpeningHours, INFO_POINT_ZOOM, infoPointSnapshot(), canBeLandmark() (+54 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (58): download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS (+50 more)

### Community 47 - "Community 47"
Cohesion: 0.05
Nodes (51): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+43 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (56): InsertedVenue, SnapshotConnector, SnapshotNavEdge, SnapshotSource, AIRLINES, FOOD, RETAIL, BuildingSpec (+48 more)

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (51): GraphLayer(), graphViews(), neighbourPositions(), createGraphInteractions(), onMove(), onUp(), preview(), snapped() (+43 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (55): PERMISSION_MODULE_LABELS, downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), columnIndex(), columnName(), escapeXml() (+47 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (51): ConnectorFormBody(), submit(), ConnectorDialogState, useConnectorDialog, changeKind(), CONNECTOR_KIND_LABELS, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm (+43 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (57): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+49 more)

### Community 54 - "Community 54"
Cohesion: 0.04
Nodes (28): AuthRepository, MfaRepository, ProfilesRepository, RegisterSsoAccountInput, SsoAccount, SsoRepository, InviteUserInput, toUserDataExport() (+20 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (53): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+45 more)

### Community 56 - "Community 56"
Cohesion: 0.05
Nodes (24): appServers, args, CI, projectArgs, capture(), shot(), PHONE, canvas() (+16 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (62): dependencies, fflate@^0.8.3, @indoor/data@workspace:*, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog: (+54 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (48): ClosureDialogState, ClosurePlaces, floorLabel(), fromVenueInput(), impactText(), offsetMs(), targetLabel(), places (+40 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (53): roomGeometry(), areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), GEOMETRY_ISSUE_CODES, GeometryIssueCode (+45 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (46): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+38 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (47): placeOfTarget(), AddStop(), targetOfHit(), nearestTarget(), RouteFailure, routeFailure(), routeFloors(), stepTexts() (+39 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (50): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), AddInput, addProvider(), audit(), gotrueFailure() (+42 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (47): FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate(), change() (+39 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (41): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+33 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (42): distanceM(), CONNECTOR_ACTIONS, connectorSteps(), fillTemplate(), INSTRUCTION_PLACEHOLDERS, InstructionPlaceholder, placeholderValue(), pointStep() (+34 more)

### Community 66 - "Community 66"
Cohesion: 0.04
Nodes (28): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+20 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (48): root, API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse (+40 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (42): ConnectorPanel(), DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, Toggle(), ANCHOR_OWNERS, Facts(), GraphProperties() (+34 more)

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (40): useSaveSystemSettings(), useSendTestEmail(), AnalyticsSettings(), SystemInput, SystemSetter, BASEMAP_MESSAGES, orNull(), SystemFormErrors (+32 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (40): DEFAULT_INSTRUCTION_TEMPLATES, connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp (+32 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (42): licenseFileName(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+34 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (48): canvasArea(), buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS (+40 more)

### Community 73 - "Community 73"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 74 - "Community 74"
Cohesion: 0.16
Nodes (14): SnapshotConnectorKind, CONTEXT, VENUES, ADDRESS, Collection, VENUES, airportVenue(), VenueBuilder (+6 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (44): inVenueTime(), OUTDOOR, EventCard(), pick(), scheduleText(), KIND_LABEL_EN, placementSchedule(), ChangeSummary() (+36 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (46): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+38 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (46): emptyInput(), EventDialog(), EventForm(), changeRepeat(), chooseImage(), inputOf(), LocationPicker(), eventImageUrl() (+38 more)

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (37): createCategoriesRepository(), removeFile(), saveError(), uploadIcon(), isUpload(), checkIconPng(), createFacilityTypesRepository(), inUseError() (+29 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (39): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+31 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (43): ModuleNav, TrialForm(), Banner(), CheckinNotice(), date, LicenseNotice(), ValidityNotice(), ActionLimits() (+35 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (36): EntranceField(), EntranceLayer(), EntranceState, IDLE, useEntranceStore, EntrancesPanel(), suggest(), FeatureButton() (+28 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (41): AnalyticsQueue, hide(), ANALYTICS_BATCH_MAX, ANALYTICS_BODY_MAX_BYTES, ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS (+33 more)

### Community 85 - "Community 85"
Cohesion: 0.09
Nodes (24): LoginPage, contrastOn(), enableAutoTours(), luminance(), ONBOARDING_TOUR_KEY, resetTourProgress(), TourPopover, tourProgress() (+16 more)

### Community 86 - "Community 86"
Cohesion: 0.04
Nodes (48): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+40 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (39): submit(), toggle(), FIXTURE, generate(), subjectSetup(), target, USERS, VENUE (+31 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (41): commit(), submit(), resize(), submit(), pick(), PlacementCard(), emptyInput(), inputOf() (+33 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (36): createForUnit(), editorQueues(), featuresRetry, graphRetry, graphSaveQueue(), pickFacilityTypeId(), PropertiesPatch, retryOnStatus() (+28 more)

### Community 90 - "Community 90"
Cohesion: 0.06
Nodes (32): closures_venue_period_idx, nav_edges_floor_idx, nav_edges_unique_pair, nav_nodes_floor_idx, nav_nodes_geom_idx, public.closures, public.connector_stops, public.connectors (+24 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (37): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours() (+29 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (30): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+22 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (35): eventPositions(), Placed, useEventMap(), featureName(), featurePosition(), featureView(), OriginView, originView() (+27 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (37): SnapshotNavNode, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor() (+29 more)

### Community 95 - "Community 95"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (39): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+31 more)

### Community 97 - "Community 97"
Cohesion: 0.06
Nodes (41): dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog:, @indoor/domain@workspace:*, lucide-react@catalog:, radix-ui@catalog:, sonner@catalog: (+33 more)

### Community 98 - "Community 98"
Cohesion: 0.09
Nodes (30): candidateLabels(), CandidateList(), ImageSource(), KIND_LABELS, Results(), ScanPanel(), ScanSource, useActivePlan() (+22 more)

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (35): ApiKeysPanel(), DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES, deliveriesKey, keysKey, root (+27 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (31): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+23 more)

### Community 101 - "Community 101"
Cohesion: 0.14
Nodes (32): ImdfOccupantCategory, ImdfVenueCategory, isPolygonal(), AMENITY_CATEGORY_BY_ICON, OUTDOOR_UNIT_CATEGORY, UNIT_CATEGORY_BY_KIND, VENUE_CATEGORY_BY_TYPE, builtinIcon() (+24 more)

### Community 102 - "Community 102"
Cohesion: 0.06
Nodes (38): @indoor/domain, @biomejs/biome, dependencies, @indoor/domain@workspace:*, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog: (+30 more)

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (32): BuildingType, slugFromName(), withNewIds(), serviceHeaders, newToken(), sha256Hex(), toBase64Url(), trialEnv() (+24 more)

### Community 104 - "Community 104"
Cohesion: 0.12
Nodes (21): AdminTour, LABELS, seenKey, useTourStore(), ANALYTICS_TOUR, CLOSURES_TOUR, DASHBOARD_TOUR, EVENTS_TOUR (+13 more)

### Community 105 - "Community 105"
Cohesion: 0.06
Nodes (34): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+26 more)

### Community 106 - "Community 106"
Cohesion: 0.11
Nodes (31): drawKindLabel(), drawKindValue(), OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, KindPicker(), choose(), defaultDrawKinds(), EditorPatch (+23 more)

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
Cohesion: 0.09
Nodes (28): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+20 more)

### Community 113 - "Community 113"
Cohesion: 0.09
Nodes (30): CopyField(), copyText(), EmbedPanel(), MinimapSection(), EMBED_MAP_SIZE, EMBED_MINIMAP_SIZE, escapeAttribute(), iframeCode() (+22 more)

### Community 114 - "Community 114"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 115 - "Community 115"
Cohesion: 0.08
Nodes (24): closureTargetAt(), interceptCanvasClick(), attributed, Basemap, BASEMAP_LAYER_ID, BASEMAP_SOURCE_ID, firstLayerAfterBackground(), color (+16 more)

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (31): MapLabel, kind, LABEL_LAYER_ID, LABEL_SOURCE_ID, labelCollection(), labelProperties(), PLACEMENT, TextAnchor (+23 more)

### Community 117 - "Community 117"
Cohesion: 0.07
Nodes (33): @types/react@catalog:, @types/react, @types/react@catalog:, @types/react@catalog:, react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog: (+25 more)

### Community 118 - "Community 118"
Cohesion: 0.10
Nodes (17): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, EditorState, Direction, isTyping() (+9 more)

### Community 119 - "Community 119"
Cohesion: 0.13
Nodes (19): page, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice (+11 more)

### Community 120 - "Community 120"
Cohesion: 0.10
Nodes (12): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), capture() (+4 more)

### Community 121 - "Community 121"
Cohesion: 0.06
Nodes (33): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+25 more)

### Community 122 - "Community 122"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 123 - "Community 123"
Cohesion: 0.09
Nodes (22): polygonAreaM2(), ringAreaM2(), roundAreaM2(), applyGraphPatch(), DISTANCE_UNIT, EARTH_RADIUS_M, apply(), BASE (+14 more)

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (28): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+20 more)

### Community 125 - "Community 125"
Cohesion: 0.09
Nodes (26): ExportResult, collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures() (+18 more)

### Community 126 - "Community 126"
Cohesion: 0.12
Nodes (27): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, beforeHide, choice, choosePrivacy(), listeners (+19 more)

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (28): onPremTrialRefusal(), checkCheckinRequest(), CheckinCheck, CheckinRequest, checkNewRelease(), InstallationReleaseState, installationReleaseState(), readSha256() (+20 more)

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (27): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+19 more)

### Community 129 - "Community 129"
Cohesion: 0.10
Nodes (23): EntranceFeature, ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents() (+15 more)

### Community 130 - "Community 130"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (27): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), toPatch(), validate(), submit() (+19 more)

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (21): TemplatePreview(), fieldKeyFromLabel(), airportStation, campus, custom, factoryWarehouse, hospital, hours (+13 more)

### Community 133 - "Community 133"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 134 - "Community 134"
Cohesion: 0.08
Nodes (29): @types/geojson@catalog:, @types/geojson, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, devDependencies (+21 more)

### Community 135 - "Community 135"
Cohesion: 0.11
Nodes (21): useVenueBranding(), snapshot, VenueBrand, venueBrand(), appliedColors, feature(), FLOW_DASHES, flows (+13 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 137 - "Community 137"
Cohesion: 0.08
Nodes (28): typescript, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports (+20 more)

### Community 138 - "Community 138"
Cohesion: 0.11
Nodes (14): AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, checkedName(), createAccessGroupsRepository(), mine(), mapRow(), ACCESS_GROUP_NAME_MAX (+6 more)

### Community 139 - "Community 139"
Cohesion: 0.15
Nodes (23): BrandingFormErrors, BrandingFormValues, ColorNote, colorNotes(), livePreview(), MESSAGES, ratio, empty (+15 more)

### Community 140 - "Community 140"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 141 - "Community 141"
Cohesion: 0.17
Nodes (23): fontCss(), main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document() (+15 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (23): SnapshotPolygon, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph() (+15 more)

### Community 144 - "Community 144"
Cohesion: 0.15
Nodes (20): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+12 more)

### Community 145 - "Community 145"
Cohesion: 0.14
Nodes (17): gridGraph(), { performance }, at(), corridor(), edge(), node(), pathOf(), draftOf() (+9 more)

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (16): i18next@catalog:, ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), homeTour(), infoPointTour(), ShowSheet, venueTour() (+8 more)

### Community 147 - "Community 147"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 148 - "Community 148"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 149 - "Community 149"
Cohesion: 0.18
Nodes (18): channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI, applyBranding() (+10 more)

### Community 150 - "Community 150"
Cohesion: 0.14
Nodes (20): sanitizeAnalyticsEvents(), TRIAL_MAX_DAYS, checkTrialRequest(), createRateLimiter(), hasControl(), HostedTrialRequestCheck, isEmail(), LIMITS (+12 more)

### Community 151 - "Community 151"
Cohesion: 0.21
Nodes (17): allHelpSlugs(), HelpArticle, helpArticle(), helpContents(), sources, GlossaryArticle(), HelpPage(), useScrollToHash() (+9 more)

### Community 152 - "Community 152"
Cohesion: 0.17
Nodes (19): InfoPointDialog(), InfoPointDialogTarget, InfoPointForm(), Places, PROBLEMS, PlaylistDraft, playlistDraft(), PlaylistFields() (+11 more)

### Community 153 - "Community 153"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 154 - "Community 154"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 155 - "Community 155"
Cohesion: 0.15
Nodes (16): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+8 more)

### Community 156 - "Community 156"
Cohesion: 0.10
Nodes (21): @axe-core/playwright@catalog:, @axe-core/playwright, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, @indoor/domain@workspace:*, @types/node@catalog:, typescript@catalog: (+13 more)

### Community 157 - "Community 157"
Cohesion: 0.10
Nodes (21): @playwright/test@catalog:, @playwright/test, @playwright/test@catalog:, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @playwright/test@catalog:, @types/node@catalog: (+13 more)

### Community 158 - "Community 158"
Cohesion: 0.12
Nodes (15): createSnapshotsRepository(), privateFile(), privateLatest(), httpFailure(), PRIVATE_NO_ACCESS, PRIVATE_VENUE, SERVICE_INACTIVE, TRIAL_ENDED (+7 more)

### Community 159 - "Community 159"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 160 - "Community 160"
Cohesion: 0.19
Nodes (18): placeText(), UNIT_STATUS_TEXT, takenMessage(), UnitLinks(), add(), addTyped(), onKeyDown(), UnitSelection (+10 more)

### Community 161 - "Community 161"
Cohesion: 0.14
Nodes (18): privacyPage(), OUTCOMES, pending, postVerify(), RequestResult, requestTrial(), VerifyResult, visitorUrl (+10 more)

### Community 162 - "Community 162"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 163 - "Community 163"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 164 - "Community 164"
Cohesion: 0.11
Nodes (19): pdfjs-dist@catalog:, devDependencies, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/domain@workspace:*, pdfjs-dist@catalog:, @types/node@catalog:, typescript@catalog: (+11 more)

### Community 165 - "Community 165"
Cohesion: 0.17
Nodes (14): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+6 more)

### Community 166 - "Community 166"
Cohesion: 0.19
Nodes (15): keyOf(), readDeviceToken(), saveDeviceToken(), OnScreenKeyboard(), ROWS, PairingScreen(), submit(), DeviceAccess (+7 more)

### Community 167 - "Community 167"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 168 - "Community 168"
Cohesion: 0.10
Nodes (20): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+12 more)

### Community 169 - "Community 169"
Cohesion: 0.23
Nodes (18): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, installation(), modelOf(), num(), numOrNull() (+10 more)

### Community 170 - "Community 170"
Cohesion: 0.16
Nodes (15): LineStringSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult(), SCAN_MIN_ROOM_M2 (+7 more)

### Community 171 - "Community 171"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 172 - "Community 172"
Cohesion: 0.19
Nodes (18): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+10 more)

### Community 173 - "Community 173"
Cohesion: 0.19
Nodes (7): SaveState, SaveOp, SaveQueue, SaveQueueOptions, SaveStatus, deferred(), setup()

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (15): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), FILTERS, InstructionsForm(), LANGUAGE_LABELS (+7 more)

### Community 175 - "Community 175"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 176 - "Community 176"
Cohesion: 0.13
Nodes (19): image, logging, restart, logging, aliases, depends_on, image, logging (+11 more)

### Community 177 - "Community 177"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 178 - "Community 178"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 179 - "Community 179"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (14): app.asset_in_use(), app.enforce_placement_image(), app.placement_locations_write(), app.placements_before_write(), objects_placement_image, placement_locations_location_idx, placement_locations_write, placements_before_write (+6 more)

### Community 181 - "Community 181"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 182 - "Community 182"
Cohesion: 0.14
Nodes (15): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+7 more)

### Community 183 - "Community 183"
Cohesion: 0.18
Nodes (15): count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), changeCount(), ChangeGroup (+7 more)

### Community 184 - "Community 184"
Cohesion: 0.29
Nodes (14): home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), PrivacyPage(), retryVerify() (+6 more)

### Community 185 - "Community 185"
Cohesion: 0.12
Nodes (17): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+9 more)

### Community 186 - "Community 186"
Cohesion: 0.15
Nodes (16): expected(), expected(), CategoryKey, createLargeVenue(), Db, FloorKey, FLOORS, insertRows() (+8 more)

### Community 187 - "Community 187"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 188 - "Community 188"
Cohesion: 0.19
Nodes (14): toDisplaySettingsUpdate(), row, BRANDING_KEYS, BrandingInput, brandingJson(), BrandingProblem, checkBranding(), EMPTY_BRANDING (+6 more)

### Community 189 - "Community 189"
Cohesion: 0.12
Nodes (3): LicenseRepository, LicenseLimits, QuotaUsage

### Community 190 - "Community 190"
Cohesion: 0.15
Nodes (15): VenueTemplateSchema, DEFAULT_LABELS, isRecord(), LABEL_LANGUAGES, LABEL_TERMS, LabelLanguage, LabelProblems, LabelsInput (+7 more)

### Community 191 - "Community 191"
Cohesion: 0.17
Nodes (13): TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point(), VENUE_ROW_TABLES, VenueRow (+5 more)

### Community 192 - "Community 192"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 193 - "Community 193"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 194 - "Community 194"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 195 - "Community 195"
Cohesion: 0.17
Nodes (10): ConnectorInput, ConnectorRow, ConnectorsRepository, isDirection(), isKind(), mapConnectorRow(), row, ConnectorDraft (+2 more)

### Community 196 - "Community 196"
Cohesion: 0.17
Nodes (9): PUBLISH_SCHEDULE_LIST_LIMIT, PublishSchedulesRepository, ScheduleRow, PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus, SCHEDULE_MAX_AHEAD_DAYS, SCHEDULE_NOTES_MAX (+1 more)

### Community 197 - "Community 197"
Cohesion: 0.19
Nodes (13): DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace(), NO_DIRECTORY_FILTER, OUTDOOR_FILTER (+5 more)

### Community 198 - "Community 198"
Cohesion: 0.21
Nodes (14): daysRemaining(), GRACE_DAYS, importTooLarge(), LicenseNotice, licenseNotice(), LIMIT_KINDS, LIMIT_LABELS, LimitKind (+6 more)

### Community 199 - "Community 199"
Cohesion: 0.25
Nodes (14): matchToken(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch, searchWords() (+6 more)

### Community 200 - "Community 200"
Cohesion: 0.30
Nodes (15): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+7 more)

### Community 201 - "Community 201"
Cohesion: 0.22
Nodes (13): submit(), submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult (+5 more)

### Community 202 - "Community 202"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 203 - "Community 203"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 204 - "Community 204"
Cohesion: 0.22
Nodes (10): PictogramKey, TemplateCategory, TemplateLocationType, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), Pictogram(), LEGACY_SHAPES (+2 more)

### Community 205 - "Community 205"
Cohesion: 0.15
Nodes (13): depends_on, image, logging, restart, volumes, condition, required, db (+5 more)

### Community 206 - "Community 206"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 207 - "Community 207"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 208 - "Community 208"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 209 - "Community 209"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 210 - "Community 210"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 211 - "Community 211"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 213 - "Community 213"
Cohesion: 0.33
Nodes (10): infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), OriginPointDraft, originPointsKey(), SnapError, toChanges(), useOriginPoints() (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 215 - "Community 215"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 216 - "Community 216"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 217 - "Community 217"
Cohesion: 0.17
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 218 - "Community 218"
Cohesion: 0.20
Nodes (7): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, HELP_TOUR, ONBOARDING_TOUR

### Community 219 - "Community 219"
Cohesion: 0.42
Nodes (8): otherFloors(), instructionTemplatesKey(), useInfoPoints(), useInstructionTemplates(), useOriginPoints(), useVenueFeatures(), useRouteSources(), useSaveInstructionTemplates()

### Community 220 - "Community 220"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 221 - "Community 221"
Cohesion: 0.35
Nodes (9): app.backup_runs, app.health_alerts, app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx, public.system_health() (+1 more)

### Community 222 - "Community 222"
Cohesion: 0.22
Nodes (8): en, id, TRIAL_COPY, TrialCopy, shape(), BUILDING_SIZES, BUILDING_TYPES, BuildingSize

### Community 223 - "Community 223"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 224 - "Community 224"
Cohesion: 0.31
Nodes (5): createRouteRecorder(), RouteRecorderOptions, EDGES, setup(), AnalyticsRouteEdges

### Community 225 - "Community 225"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 226 - "Community 226"
Cohesion: 0.24
Nodes (7): Fixtures, base(), playlist(), PNG, setUp(), slide(), FullVenue

### Community 227 - "Community 227"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 228 - "Community 228"
Cohesion: 0.20
Nodes (4): hosting.insert_rows(), pg_temp.edge_count(), pg_temp.license(), pg_temp.attempt()

### Community 229 - "Community 229"
Cohesion: 0.50
Nodes (7): articles, articleLinks(), articleTitle(), parseInline(), parseMarkdown(), plain(), slugify()

### Community 230 - "Community 230"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 231 - "Community 231"
Cohesion: 0.36
Nodes (7): IDP_METADATA_URL, IDP_PASSWORD, SSO_DOMAIN, capture(), removeSsoData(), shot(), ssoSignIn()

### Community 232 - "Community 232"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 234 - "Community 234"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 235 - "Community 235"
Cohesion: 0.31
Nodes (7): PREVIEW_READY, PREVIEW_SNAPSHOT, PreviewSnapshotMessage, readPreviewMessage(), withPreviewMode(), SnapshotSchema, snapshot()

### Community 236 - "Community 236"
Cohesion: 0.22
Nodes (7): { chromium }, EMBLEMS, font, LOGOS, out, require, root

### Community 237 - "Community 237"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 238 - "Community 238"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (5): backup(), capture(), Load, report(), shot()

### Community 240 - "Community 240"
Cohesion: 0.46
Nodes (7): areaM2(), LabelPlacement, LabelDisplay, labelDisplay(), labelPriority(), largestPolygon(), mapLabels()

### Community 241 - "Community 241"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 245 - "Community 245"
Cohesion: 0.38
Nodes (4): Demo(), DemoBoundary, DemoMap, DEMO_URL

### Community 246 - "Community 246"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 247 - "Community 247"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 248 - "Community 248"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 249 - "Community 249"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 251 - "Community 251"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 252 - "Community 252"
Cohesion: 0.57
Nodes (4): createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial()

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 254 - "Community 254"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 255 - "Community 255"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 256 - "Community 256"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 257 - "Community 257"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 258 - "Community 258"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 259 - "Community 259"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 260 - "Community 260"
Cohesion: 0.67
Nodes (4): check(), die(), say(), uji-paket.sh script

### Community 261 - "Community 261"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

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
Nodes (3): at(), FLOORS, graphOf()

### Community 266 - "Community 266"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 267 - "Community 267"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 268 - "Community 268"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 269 - "Community 269"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 270 - "Community 270"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 271 - "Community 271"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 272 - "Community 272"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 273 - "Community 273"
Cohesion: 0.50
Nodes (3): EDITOR_TOUR, isEditorBusy(), idle

### Community 274 - "Community 274"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 275 - "Community 275"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 276 - "Community 276"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 277 - "Community 277"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-7946`, `RFC-9562`, `TARGETS`, `RFC-6238` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3327 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **96 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 15` to `Community 5`, `Community 166`, `Community 9`, `Community 11`, `Community 45`, `Community 146`, `Community 61`, `Community 117`, `Community 30`, `Community 57`, `Community 126`, `Community 93`, `Community 25`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-7946`, `RFC-9562` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.041118532011063885 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 17` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 131`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 139`, `Community 15`, `Community 16`, `Community 18`, `Community 138`, `Community 19`, `Community 152`, `Community 25`, `Community 24`, `Community 28`, `Community 29`, `Community 30`, `Community 158`, `Community 160`, `Community 31`, `Community 166`, `Community 42`, `Community 43`, `Community 46`, `Community 174`, `Community 52`, `Community 54`, `Community 56`, `Community 58`, `Community 60`, `Community 195`, `Community 68`, `Community 196`, `Community 75`, `Community 78`, `Community 79`, `Community 80`, `Community 212`, `Community 213`, `Community 84`, `Community 88`, `Community 89`, `Community 219`, `Community 93`, `Community 113`, `Community 123`, `Community 126`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.026542623884564267 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 2`, `Community 5`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 139`, `Community 15`, `Community 18`, `Community 151`, `Community 152`, `Community 25`, `Community 153`, `Community 30`, `Community 160`, `Community 161`, `Community 37`, `Community 174`, `Community 52`, `Community 183`, `Community 55`, `Community 184`, `Community 58`, `Community 60`, `Community 61`, `Community 68`, `Community 69`, `Community 75`, `Community 78`, `Community 82`, `Community 83`, `Community 88`, `Community 98`, `Community 99`, `Community 113`, `Community 245`, `Community 246`, `Community 126`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03399407609933926 - nodes in this community are weakly interconnected._