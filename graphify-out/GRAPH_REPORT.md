# Graph Report - indoor-map  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10524 nodes · 34333 edges · 344 communities (259 shown, 85 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 520 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7cdd591`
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
- Community 262
- Community 263
- Community 264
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
- Community 287
- Community 303

## God Nodes (most connected - your core abstractions)
1. `Button()` - 376 edges
2. `VenueId` - 272 edges
3. `Input()` - 155 edges
4. `cn()` - 151 edges
5. `test` - 136 edges
6. `createRepositories()` - 124 edges
7. `toDataError()` - 122 edges
8. `FormNotice()` - 119 edges
9. `DialogHeader()` - 112 edges
10. `DialogTitle()` - 112 edges

## Surprising Connections (you probably didn't know these)
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts
- `OriginPointDraft` --references--> `Position`  [EXTRACTED]
  apps/admin/src/features/origin-points/queries.ts → packages/domain/src/geometry.ts

## Import Cycles
- None detected.

## Communities (344 total, 85 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (48): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, TestVenue, unitSquare(), AdminShell, EditorPage (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (176): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, createAuthRepository(), signOut() (+168 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (167): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useCurrentProfile(), DataTableGallery(), SURFACES, TEXT_PAIRS (+159 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (118): createRepositories(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+110 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (140): Choice(), useVenueSelection, venuesKey, AccessGroupDialog(), AccessGroupsPanel(), DeleteAccessGroupDialog(), Open, MembersDialog() (+132 more)

### Community 5 - "Community 5"
Cohesion: 0.02
Nodes (112): Draft, move(), placeText(), takenMessage(), UnitLinks(), add(), addTyped(), onKeyDown() (+104 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (110): submit(), haversineM(), Geometry, SnapshotGraph, SnapshotPosition, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft (+102 more)

### Community 7 - "Community 7"
Cohesion: 0.02
Nodes (56): VenueSelection, submit(), EventSave, DataClient, AccessGroupsRepository, AliasesRepository, aliasKey(), AliasRow (+48 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (104): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+96 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (77): seedPublishHistory(), envFile, VENUES, InsertedVenue, SnapshotConnector, SnapshotSource, TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES (+69 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (69): ACCOUNTS, env, envFile, Fixtures, PublishedVenue, globalSetup(), LoginPage, appServers (+61 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (110): useFloorSelection(), chooseImage(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, RESULT_FILTER, Summary() (+102 more)

### Community 12 - "Community 12"
Cohesion: 0.03
Nodes (107): hasOpeningHours(), OpeningHours, INFO_POINT_ZOOM, infoPointSnapshot(), PREVIEW_READY, PREVIEW_SNAPSHOT, PreviewSnapshotMessage, Graph (+99 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (96): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+88 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (62): RFC-6238, currentLicenseId(), DEV_KEY, devLicenseFile(), releaseLicense(), resetCheckin(), restoreLicense(), runScheduledCheckin() (+54 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (79): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+71 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (78): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+70 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (83): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+75 more)

### Community 18 - "Community 18"
Cohesion: 0.03
Nodes (62): page, ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary() (+54 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (68): useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, AuthLayout(), ForgotPasswordPage(), ACTIVITY_EVENTS, markActivity() (+60 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (86): loadCrowd(), crowdAreas(), useCrowdMap(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson() (+78 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (79): Applicant, canonicalize(), fromBase64(), importLicensePublicKey(), isCount(), isDate(), addDays(), addYear() (+71 more)

### Community 22 - "Community 22"
Cohesion: 0.03
Nodes (77): CadConverterRepository, CadLayer, CadRender, createCadConverterRepository(), post(), DXF, Messages, SCAN (+69 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (70): ColorField(), isColorValue(), Field(), aliasesKey(), AliasField(), PROBLEM_MESSAGES, useAliasDraft(), FacilityIconPreview() (+62 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (54): BrandGallery(), Section(), AccountMenu(), DEFAULT_HOURS, HOURS_ERRORS, PlaceField(), choose(), onKeyDown() (+46 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (70): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ConnectorPanel(), useConnectors(), ClosureMenu, CONTROL_LABELS, EditorCanvas() (+62 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (62): FOCUS_MIN_ZOOM, focusZoom(), geometryBounds(), Corners, Georeferencer, LngLat, GraphInteractionOptions, GraphNodeDrag (+54 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (70): PanelMessage(), useVisitorTour(), useMediaQuery(), Brand(), DESKTOP_QUERY, Logo(), MapArea(), MOBILE_HEADER_PX (+62 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (71): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+63 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (55): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+47 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (66): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+58 more)

### Community 31 - "Community 31"
Cohesion: 0.04
Nodes (66): DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, EDIT_COLORS, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE (+58 more)

### Community 32 - "Community 32"
Cohesion: 0.04
Nodes (54): FormPlace, BUILDINGS, FLOORS, g, venueId, floorId, KIND_ORDER, PlaceKind (+46 more)

### Community 33 - "Community 33"
Cohesion: 0.04
Nodes (49): COORDINATE_DECIMALS, createFeatureEditor(), onClick(), drawStyles(), EditableFeature, editableFlags(), FeatureEditor, FeatureEditorCallbacks (+41 more)

### Community 34 - "Community 34"
Cohesion: 0.04
Nodes (54): geometryFromColumn(), geometryToColumn(), nullableGeometryFromColumn(), positionFromColumn(), blank(), createEventsRepository(), get(), setLocations() (+46 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (64): boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS, stickersPdf() (+56 more)

### Community 36 - "Community 36"
Cohesion: 0.04
Nodes (45): FormState, listPage(), Page, PAGE_SIZE, PageQuery, pageRange(), PageResponse, ActorRow (+37 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (48): ClosureMarkData, closureMarks(), base, snapshot, facility, index, snapshot, at() (+40 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (50): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), distanceM(), DEFAULT_INSTRUCTION_TEMPLATES, INSTRUCTION_ACTION_LABELS (+42 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (57): commit(), submit(), submit(), BUILDING_SIZES, BUILDING_TYPES, CSV_LABELS, date, dateTime (+49 more)

### Community 41 - "Community 41"
Cohesion: 0.05
Nodes (43): TestRouteState, RouteFailure, stepTexts(), graph, index, lobby, radiology, snapshot (+35 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (54): candidatesFor(), NearestList, DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace() (+46 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (26): capture(), shot(), capture(), shot(), Demo, createFullVenue(), Db, hoursRows() (+18 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (53): AppLayout(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody(), ModuleItem(), NavItem(), Sidebar() (+45 more)

### Community 45 - "Community 45"
Cohesion: 0.05
Nodes (40): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+32 more)

### Community 46 - "Community 46"
Cohesion: 0.04
Nodes (36): app.log_event(), audit_events_occurred_idx, public.audit_events, public.system_settings, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes (+28 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (48): createGraphInteractions(), onMove(), onUp(), preview(), snapped(), ARROW_IMAGE_ID, ARROW_SIZE, arrowHead() (+40 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (53): Calibration(), GeoreferencePanel(), resize(), meters, NumberField(), commit(), parseDecimal(), FALLBACK_CENTER (+45 more)

### Community 49 - "Community 49"
Cohesion: 0.05
Nodes (53): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+45 more)

### Community 50 - "Community 50"
Cohesion: 0.04
Nodes (48): saveValid(), ellipse(), here, lines, lucideRoot, num(), points(), rect() (+40 more)

### Community 51 - "Community 51"
Cohesion: 0.05
Nodes (56): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog: (+48 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (25): SheetSnap, targetOfPick(), useExploreMap(), ExploreData, createExploreStore(), ExploreState, FocusMode, INITIAL (+17 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (49): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, hasBlockingFindings(), venueToday(), INACTIVE, activeSnapshot() (+41 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (45): submit(), toggle(), FIXTURE, generate(), subjectSetup(), target, USERS, VENUE (+37 more)

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (49): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+41 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (40): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+32 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (52): @indoor/data@workspace:*, @indoor/routing@workspace:*, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3 (+44 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (38): ConnectorDialogState, capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText() (+30 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (47): fromVenueInput(), offsetMs(), toVenueInput(), zoneParts(), submit(), useVenueTimezone(), useNow(), EventCard() (+39 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (43): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS, AUDIT_TABLE_LABELS (+35 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (41): createForUnit(), editorQueues(), graphSaveQueue(), pickFacilityTypeId(), PropertiesPatch, saveQueue(), SHAPE_OF, UNIT_CODE_MESSAGES (+33 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (36): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+28 more)

### Community 66 - "Community 66"
Cohesion: 0.06
Nodes (38): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+30 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (44): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+36 more)

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (36): HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence() (+28 more)

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (36): Editor(), footprintCenter(), useActivePlan(), useStepFloor(), LockBanner(), time, ACTIVITY_EVENTS, EditLockState (+28 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (28): choose(), EditorState, EMPTY_GRAPH, GRAPH_SHOWN, GRAPH_TOOLS, IDLE, SaveSource, withPatch() (+20 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (37): connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp, gtColumns (+29 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (19): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+11 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (41): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+33 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (38): newLicenseId(), onPremTrialIssueRequest(), trialApprovalDaysProblem(), InviteInput, inviteScope(), Role, ROLES, activeSuperAdmin() (+30 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (27): public.edit_locks, public.publications, publications_one_active, public.publish_begin(), public.publish_commit(), app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock() (+19 more)

### Community 76 - "Community 76"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 77 - "Community 77"
Cohesion: 0.05
Nodes (42): @indoor/ui@workspace:*, lucide-react@catalog:, react-dom@catalog:, @indoor/ui, lucide-react, react-dom, dependencies, @indoor/domain@workspace:* (+34 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (34): fileSlug(), saveBlob(), exportMap(), submit(), describeSkipped(), ExportRequest, ExportResult, useExportMap() (+26 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (36): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours() (+28 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (31): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+23 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (35): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+27 more)

### Community 82 - "Community 82"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 83 - "Community 83"
Cohesion: 0.10
Nodes (36): nearestTarget(), ExploreContext, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_STOPS, routeCache(), getCachedSearchIndex() (+28 more)

### Community 84 - "Community 84"
Cohesion: 0.12
Nodes (35): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+27 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (32): LABEL_FONT, LATIN, LATIN_EXT, LATIN, LATIN_EXT, MapLabel, hasLocationIcon, kind (+24 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (26): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+18 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (40): dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog:, @indoor/domain@workspace:*, lucide-react@catalog:, radix-ui@catalog:, sonner@catalog: (+32 more)

### Community 88 - "Community 88"
Cohesion: 0.20
Nodes (33): ContrastTable(), readToken(), PreviewTable(), BackupHistory(), formatDateTime(), History(), ClientsTable(), InstallationsTable() (+25 more)

### Community 89 - "Community 89"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (14): AuthRepository, MfaRepository, ProfilesRepository, UsersRepository, Db, DEMO_USERS, demoClosures(), demoEmail() (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.08
Nodes (22): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+14 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (31): requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems, State (+23 more)

### Community 93 - "Community 93"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 96 - "Community 96"
Cohesion: 0.10
Nodes (30): clearActivity(), readLastActivity(), useIdleSignOut(), check(), onActivity(), COMMON_WORDS, contextWords(), isSessionIdle() (+22 more)

### Community 97 - "Community 97"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 98 - "Community 98"
Cohesion: 0.08
Nodes (24): areaM2(), polygonAreaM2(), ringAreaM2(), applyGraphPatch(), LABEL_PRIORITY, largestPolygon(), DISTANCE_UNIT, EARTH_RADIUS_M (+16 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (34): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, pdfjs-dist@catalog:, react@catalog:, react-router@catalog:, @tanstack/react-query@catalog:, zod@catalog: (+26 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (34): @indoor/map-core@workspace:*, zustand@catalog:, @indoor/map-core, zustand, @indoor/map-core@workspace:*, dependencies, i18next@catalog:, @indoor/domain@workspace:* (+26 more)

### Community 101 - "Community 101"
Cohesion: 0.11
Nodes (28): SnapshotNavEdge, SnapshotNavNode, Network, at(), FLOORS, graphOf(), at(), CATEGORY_ID (+20 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (24): candidateLabels(), CandidateList(), KIND_LABELS, Results(), ScanPanel(), useActivePlan(), useScan(), ScanPreviewLayer() (+16 more)

### Community 103 - "Community 103"
Cohesion: 0.16
Nodes (28): data, knownClosures(), CLOSURE_REFRESH_MS, closuresQuery(), useLiveClosures(), EventDetail(), EventList(), EventRow() (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.12
Nodes (26): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+18 more)

### Community 105 - "Community 105"
Cohesion: 0.12
Nodes (26): eventPositions(), Placed, useEventMap(), RouteAction(), featureName(), featurePosition(), featureView(), OriginView (+18 more)

### Community 106 - "Community 106"
Cohesion: 0.16
Nodes (24): VenueSpec, CustomField, PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital (+16 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 108 - "Community 108"
Cohesion: 0.11
Nodes (24): CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, formFloorIds(), initialForm(), levelOf(), ConnectorInput, ConnectorRow, ConnectorsRepository (+16 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (20): vite-plugin-pwa@catalog:, vite-plugin-pwa, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf() (+12 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 111 - "Community 111"
Cohesion: 0.07
Nodes (31): @types/geojson@catalog:, @types/geojson, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, three@catalog: (+23 more)

### Community 112 - "Community 112"
Cohesion: 0.19
Nodes (24): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+16 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (27): DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES, deliveriesKey, keysKey, root, useCreateApiKey() (+19 more)

### Community 114 - "Community 114"
Cohesion: 0.11
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 115 - "Community 115"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (26): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+18 more)

### Community 117 - "Community 117"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 118 - "Community 118"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (25): cert_json(), clean(), disk_json(), disks_json(), services_json(), health-report.sh script, ask(), ask_secret() (+17 more)

### Community 120 - "Community 120"
Cohesion: 0.11
Nodes (22): LibraryModel, MODEL_BASE_HEIGHT, parseModelRef(), CreateMapOptions, createModelsLayer(), rebuild(), report(), placeModels() (+14 more)

### Community 121 - "Community 121"
Cohesion: 0.11
Nodes (25): slugFromName(), hoursRows(), point(), VENUE_ROW_TABLES, VenueRow, VenueRows, venueRows(), VenueRowTable (+17 more)

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (23): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+15 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 124 - "Community 124"
Cohesion: 0.08
Nodes (28): @biomejs/biome, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports (+20 more)

### Community 125 - "Community 125"
Cohesion: 0.10
Nodes (22): EntranceFeature, ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents() (+14 more)

### Community 126 - "Community 126"
Cohesion: 0.19
Nodes (21): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+13 more)

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (22): formatDate(), LicensePanel(), RevokeConfirm(), STATUS, todayInJakarta(), failed(), keys, useLicenseKeyActions() (+14 more)

### Community 128 - "Community 128"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 129 - "Community 129"
Cohesion: 0.10
Nodes (13): LicenseRepository, daysRemaining(), GRACE_DAYS, importTooLarge(), LicenseLimits, LicenseNotice, licenseNotice(), LimitKind (+5 more)

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (25): addYear(), EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES, EventInputErrors (+17 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (23): app.hook_password_verification_attempt(), app.hook_password_verification_attempt(), access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module (+15 more)

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (20): App(), Gate, gateKey, readGate(), AuthShell(), errorText(), FormNotice(), LoginForm() (+12 more)

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 134 - "Community 134"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (26): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), GEOMETRY_ISSUE_CODES, GeometryIssueCode, GeometryValidationOptions (+18 more)

### Community 136 - "Community 136"
Cohesion: 0.11
Nodes (24): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+16 more)

### Community 137 - "Community 137"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 138 - "Community 138"
Cohesion: 0.19
Nodes (23): roomGeometry(), Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot(), findEar() (+15 more)

### Community 139 - "Community 139"
Cohesion: 0.13
Nodes (21): currentProfileKey, FirstAdminForm(), submit(), PASSWORD_PROBLEMS, useCreateFirstAdmin(), useRefreshStatus(), modulePermissionSummary(), mfaUsersKey (+13 more)

### Community 140 - "Community 140"
Cohesion: 0.11
Nodes (16): LanguagePicker(), applyVenueLanguage(), initial, readStoredLanguage(), setLanguage(), DYNAMIC_PREFIXES, flatten(), languages (+8 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.21
Nodes (20): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+12 more)

### Community 143 - "Community 143"
Cohesion: 0.15
Nodes (17): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), RouteGraphStatus, snapshotKey(), useRouteSnapshot(), Prefetch, PrefetchHolder (+9 more)

### Community 144 - "Community 144"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 145 - "Community 145"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 146 - "Community 146"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (17): LineStringSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult(), SCAN_MIN_ROOM_M2 (+9 more)

### Community 148 - "Community 148"
Cohesion: 0.19
Nodes (19): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf(), num() (+11 more)

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (16): EdgeHours, gridGraph(), { performance }, at(), corridor(), edge(), node(), pathOf() (+8 more)

### Community 150 - "Community 150"
Cohesion: 0.14
Nodes (19): appliedColors, feature(), FLOW_DASHES, flows, is(), Role, ROUTE_FLOW_STEPS, ROUTE_LAYER_IDS (+11 more)

### Community 151 - "Community 151"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 152 - "Community 152"
Cohesion: 0.13
Nodes (20): expected(), expected(), newDb(), NO_FILTERS, signIn(), CategoryKey, createLargeVenue(), Db (+12 more)

### Community 153 - "Community 153"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (17): moveTo(), FIELD_PROBLEM_MESSAGES, useTypeChoice(), change(), lostOnChange(), CustomFieldProblem, customFieldsSchema(), FIELD_LABEL_MAX (+9 more)

### Community 155 - "Community 155"
Cohesion: 0.17
Nodes (18): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, Branding, BRANDING_KEYS, BrandingInput (+10 more)

### Community 156 - "Community 156"
Cohesion: 0.16
Nodes (14): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+6 more)

### Community 157 - "Community 157"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (15): channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI, BrandColors (+7 more)

### Community 159 - "Community 159"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 160 - "Community 160"
Cohesion: 0.20
Nodes (16): trialEnv(), trialSmtpConfig(), TRIAL_ENDED, activate(), Activation, adminUrl, getRequest(), logError() (+8 more)

### Community 161 - "Community 161"
Cohesion: 0.23
Nodes (17): WithTooltip(), canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), EditorToolbar(), HistoryButton(), TOOLS (+9 more)

### Community 162 - "Community 162"
Cohesion: 0.15
Nodes (17): count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS, changeCount() (+9 more)

### Community 163 - "Community 163"
Cohesion: 0.14
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_KEYS (+8 more)

### Community 164 - "Community 164"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 165 - "Community 165"
Cohesion: 0.14
Nodes (13): BrandMarkProps, Mark(), Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH (+5 more)

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (16): useRole(), FILTERS, IMAGE_PROBLEMS, MediaLibrary(), MediaThumb(), UploadButton(), UsageCell(), mediaKey() (+8 more)

### Community 167 - "Community 167"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 168 - "Community 168"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 169 - "Community 169"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 170 - "Community 170"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 171 - "Community 171"
Cohesion: 0.23
Nodes (14): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), PrivacyPage(), apply() (+6 more)

### Community 172 - "Community 172"
Cohesion: 0.12
Nodes (17): typescript, dependencies, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports, vitest (+9 more)

### Community 173 - "Community 173"
Cohesion: 0.23
Nodes (17): ActivationRequest, onPremTrialRefusal(), activate(), allowActivate, allowCheckin, allowTrial, checkin(), CheckinRow (+9 more)

### Community 174 - "Community 174"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 175 - "Community 175"
Cohesion: 0.19
Nodes (15): useDocumentMeta(), DEMO_URL, OUTCOMES, pending, postVerify(), RequestResult, retryVerify(), VerifyResult (+7 more)

### Community 176 - "Community 176"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 177 - "Community 177"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 178 - "Community 178"
Cohesion: 0.19
Nodes (14): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, settings, toPatch(), validate(), submit() (+6 more)

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (8): contrastOn(), enableAutoTours(), luminance(), resetTourProgress(), TourPopover, tourProgress(), openVenue(), PHONE_EN

### Community 180 - "Community 180"
Cohesion: 0.15
Nodes (10): FloorValidation, useFloorValidation(), MultiPolygon, issuesByFeature(), ValidatedFeature, ValidationIssue, boundary, features (+2 more)

### Community 181 - "Community 181"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 182 - "Community 182"
Cohesion: 0.22
Nodes (13): mapDisplaySettingsRow(), CameraView, CameraViewSchema, COLOR_KINDS, DISPLAY_MODES, HEIGHT_KINDS, HeightSchema, isRecord() (+5 more)

### Community 183 - "Community 183"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 184 - "Community 184"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 185 - "Community 185"
Cohesion: 0.29
Nodes (10): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 187 - "Community 187"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 188 - "Community 188"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 189 - "Community 189"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 190 - "Community 190"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 191 - "Community 191"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 192 - "Community 192"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 193 - "Community 193"
Cohesion: 0.21
Nodes (7): createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock

### Community 194 - "Community 194"
Cohesion: 0.15
Nodes (4): VendorClientsRepository, VendorLicense, VendorTrialRequest, VendorInstallation

### Community 195 - "Community 195"
Cohesion: 0.24
Nodes (10): checkCheckinRequest(), CheckinCheck, CheckinRequest, checkNewRelease(), InstallationReleaseState, readSha256(), ReleaseCheck, text() (+2 more)

### Community 196 - "Community 196"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 197 - "Community 197"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 198 - "Community 198"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.38
Nodes (9): useVenueGraph(), otherFloors(), instructionTemplatesKey(), useInfoPoints(), useInstructionTemplates(), useOriginPoints(), useVenueFeatures(), useRouteSources() (+1 more)

### Community 200 - "Community 200"
Cohesion: 0.26
Nodes (9): SearchField(), useDebouncedValue(), SEARCH_DEBOUNCE_MS, SEARCH_RESULTS_ID, VenueSearch(), onKeyDown(), submit(), OnScreenKeyboard() (+1 more)

### Community 201 - "Community 201"
Cohesion: 0.24
Nodes (9): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+1 more)

### Community 202 - "Community 202"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 203 - "Community 203"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 204 - "Community 204"
Cohesion: 0.29
Nodes (7): Cell, cell(), CellQueue, centroidCell(), labelPoint(), segmentDistanceSq(), signedDistance()

### Community 205 - "Community 205"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 206 - "Community 206"
Cohesion: 0.30
Nodes (8): analytics_events_time, analytics_events_venue_time, app.analytics_rollup(), public.analytics_daily, public.analytics_events, public.analytics_facts(), public.analytics_ingest(), public.analytics_rollups

### Community 207 - "Community 207"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 208 - "Community 208"
Cohesion: 0.20
Nodes (6): input(), openModule(), PATHS, PNG, seedLocations(), signedIn()

### Community 209 - "Community 209"
Cohesion: 0.29
Nodes (6): LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), LEGACY_SHAPES, PICTOGRAM_SHAPES, PictogramPart

### Community 210 - "Community 210"
Cohesion: 0.29
Nodes (7): app.license_reminders(), app.license_reminders_sent, app.notification_tokens, app.unsubscribe_url(), app.wants_notification(), public.notification_preferences, public.notification_unsubscribe()

### Community 211 - "Community 211"
Cohesion: 0.22
Nodes (6): app.has_module(), app.log_profile_changes(), app.require_module(), edit_locks_require_module, profiles_guard_module_permissions, profiles_log_changes

### Community 212 - "Community 212"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 213 - "Community 213"
Cohesion: 0.40
Nodes (8): A6_PT, contentStream(), fixed(), pdfString(), QrCard, qrCardPdf(), card, wrapText()

### Community 214 - "Community 214"
Cohesion: 0.22
Nodes (4): NON_RETRYABLE, queryClient, rootElement, router

### Community 215 - "Community 215"
Cohesion: 0.38
Nodes (6): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName(), applyBranding()

### Community 216 - "Community 216"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 217 - "Community 217"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 218 - "Community 218"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 219 - "Community 219"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 220 - "Community 220"
Cohesion: 0.27
Nodes (9): LicenseRejection, askVendor(), checkIn(), CheckinFailure, Outcome, rpc(), Target, UNTRUSTED (+1 more)

### Community 221 - "Community 221"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 222 - "Community 222"
Cohesion: 0.38
Nodes (9): app.backup_runs, app.health_alerts, app.health_backup_result(), app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx (+1 more)

### Community 223 - "Community 223"
Cohesion: 0.28
Nodes (6): submit(), base(), playlist(), PNG, setUp(), slide()

### Community 224 - "Community 224"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 225 - "Community 225"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 227 - "Community 227"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 228 - "Community 228"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 229 - "Community 229"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 230 - "Community 230"
Cohesion: 0.39
Nodes (6): app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota

### Community 231 - "Community 231"
Cohesion: 0.43
Nodes (6): BrandingPreview(), CHIPS, Mark(), RouteSketch(), brandingTokens(), mixWithWhite()

### Community 232 - "Community 232"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 233 - "Community 233"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 234 - "Community 234"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 235 - "Community 235"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 236 - "Community 236"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 237 - "Community 237"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 239 - "Community 239"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 241 - "Community 241"
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (5): checkCustomField(), VENUE_TEMPLATES, VenueTemplateSchema, VENUE_TYPES, VenueInputProblem

### Community 245 - "Community 245"
Cohesion: 0.48
Nodes (5): count(), hasUnpublishedChanges(), parseVenueDashboard(), record(), text()

### Community 246 - "Community 246"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 247 - "Community 247"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 248 - "Community 248"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 249 - "Community 249"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 250 - "Community 250"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 251 - "Community 251"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 254 - "Community 254"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 255 - "Community 255"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 256 - "Community 256"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 258 - "Community 258"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 259 - "Community 259"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 260 - "Community 260"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-6238`, `TARGETS`, `RFC-4180`, `RFC-9562` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3002 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **85 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 15` to `Community 100`, `Community 4`, `Community 103`, `Community 104`, `Community 105`, `Community 8`, `Community 200`, `Community 140`, `Community 17`, `Community 24`, `Community 89`, `Community 27`, `Community 28`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-6238`, `TARGETS` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02290622763063708 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 7` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 140`, `Community 143`, `Community 17`, `Community 19`, `Community 22`, `Community 23`, `Community 151`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 152`, `Community 30`, `Community 32`, `Community 34`, `Community 35`, `Community 36`, `Community 162`, `Community 166`, `Community 38`, `Community 40`, `Community 178`, `Community 182`, `Community 58`, `Community 59`, `Community 63`, `Community 66`, `Community 69`, `Community 199`, `Community 72`, `Community 78`, `Community 208`, `Community 90`, `Community 98`, `Community 103`, `Community 104`, `Community 105`, `Community 108`, `Community 244`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.022711563148020145 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 4` to `Community 2`, `Community 132`, `Community 5`, `Community 8`, `Community 11`, `Community 139`, `Community 13`, `Community 142`, `Community 15`, `Community 19`, `Community 23`, `Community 151`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 162`, `Community 166`, `Community 40`, `Community 171`, `Community 44`, `Community 175`, `Community 48`, `Community 58`, `Community 59`, `Community 61`, `Community 69`, `Community 73`, `Community 81`, `Community 88`, `Community 92`, `Community 102`, `Community 231`, `Community 104`, `Community 103`, `Community 105`, `Community 113`, `Community 126`, `Community 127`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.0330371383002962 - nodes in this community are weakly interconnected._