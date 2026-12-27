export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: { extensions?: Json; operationName?: string; query?: string; variables?: Json };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      access_group_members: {
        Row: {
          created_at: string;
          group_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          group_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          group_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'access_group_members_group_id_fkey';
            columns: ['group_id'];
            isOneToOne: false;
            referencedRelation: 'access_groups';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'access_group_members_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      access_groups: {
        Row: {
          created_at: string;
          id: string;
          name: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'access_groups_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      account_notices: {
        Row: {
          created_at: string;
          details: NonNullable<Json>;
          id: string;
          kind: string;
          retry_at: string;
          sent_at: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          details?: NonNullable<Json>;
          id?: string;
          kind: string;
          retry_at?: string;
          sent_at?: string | null;
          user_id: string;
        };
        Update: {
          created_at?: string;
          details?: NonNullable<Json>;
          id?: string;
          kind?: string;
          retry_at?: string;
          sent_at?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'account_notices_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      analytics_daily: {
        Row: {
          count: number;
          day: string;
          key: string;
          metric: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          count: number;
          day: string;
          key: string;
          metric: string;
          venue_id: string;
        };
        Update: {
          count?: number;
          day?: string;
          key?: string;
          metric?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'analytics_daily_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      analytics_edge_daily: {
        Row: {
          count: number;
          day: string;
          edge_id: string;
          snapshot_version: number;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          count: number;
          day: string;
          edge_id: string;
          snapshot_version: number;
          venue_id: string;
        };
        Update: {
          count?: number;
          day?: string;
          edge_id?: string;
          snapshot_version?: number;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'analytics_edge_daily_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      analytics_events: {
        Row: {
          device: Database['public']['Enums']['analytics_device'];
          id: number;
          kind: Database['public']['Enums']['analytics_kind'];
          language: Database['public']['Enums']['language_code'];
          occurred_at: string;
          origin_kind: string | null;
          origin_ref: string | null;
          placement_id: string | null;
          query: string | null;
          result_count: number | null;
          source: Database['public']['Enums']['analytics_source'];
          source_ref: string | null;
          target_id: string | null;
          target_kind: string | null;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          device: Database['public']['Enums']['analytics_device'];
          id?: never;
          kind: Database['public']['Enums']['analytics_kind'];
          language: Database['public']['Enums']['language_code'];
          occurred_at?: string;
          origin_kind?: string | null;
          origin_ref?: string | null;
          placement_id?: string | null;
          query?: string | null;
          result_count?: number | null;
          source: Database['public']['Enums']['analytics_source'];
          source_ref?: string | null;
          target_id?: string | null;
          target_kind?: string | null;
          venue_id: string;
        };
        Update: {
          device?: Database['public']['Enums']['analytics_device'];
          id?: never;
          kind?: Database['public']['Enums']['analytics_kind'];
          language?: Database['public']['Enums']['language_code'];
          occurred_at?: string;
          origin_kind?: string | null;
          origin_ref?: string | null;
          placement_id?: string | null;
          query?: string | null;
          result_count?: number | null;
          source?: Database['public']['Enums']['analytics_source'];
          source_ref?: string | null;
          target_id?: string | null;
          target_kind?: string | null;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'analytics_events_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      analytics_rollups: {
        Row: {
          day: string;
          rolled_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          day: string;
          rolled_at?: string;
          venue_id: string;
        };
        Update: {
          day?: string;
          rolled_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'analytics_rollups_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      api_keys: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: string;
          key_hash: string;
          last_used_at: string | null;
          name: string;
          prefix: string;
          revoked_at: string | null;
          revoked_by: string | null;
          scopes: string[];
          venue_ids: string[] | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          key_hash: string;
          last_used_at?: string | null;
          name: string;
          prefix: string;
          revoked_at?: string | null;
          revoked_by?: string | null;
          scopes: string[];
          venue_ids?: string[] | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          key_hash?: string;
          last_used_at?: string | null;
          name?: string;
          prefix?: string;
          revoked_at?: string | null;
          revoked_by?: string | null;
          scopes?: string[];
          venue_ids?: string[] | null;
        };
        Relationships: [
          {
            foreignKeyName: 'api_keys_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'api_keys_revoked_by_fkey';
            columns: ['revoked_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      audit_events: {
        Row: {
          action: string;
          details: NonNullable<Json>;
          entity: string | null;
          entity_id: string | null;
          id: number;
          module: string | null;
          occurred_at: string;
          search_text: string | null;
          user_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          details?: NonNullable<Json>;
          entity?: string | null;
          entity_id?: string | null;
          id?: never;
          module?: string | null;
          occurred_at?: string;
          search_text?: never;
          user_id?: string | null;
        };
        Update: {
          action?: string;
          details?: NonNullable<Json>;
          entity?: string | null;
          entity_id?: string | null;
          id?: never;
          module?: string | null;
          occurred_at?: string;
          search_text?: never;
          user_id?: string | null;
        };
        Relationships: [];
      };
      buildings: {
        Row: {
          code: string;
          created_at: string;
          default_floor_id: string | null;
          footprint: unknown;
          id: string;
          name: string;
          sort_order: number;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          created_at?: string;
          default_floor_id?: string | null;
          footprint?: unknown;
          id?: string;
          name: string;
          sort_order?: number;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          code?: string;
          created_at?: string;
          default_floor_id?: string | null;
          footprint?: unknown;
          id?: string;
          name?: string;
          sort_order?: number;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'buildings_default_floor_fk';
            columns: ['default_floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'buildings_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      categories: {
        Row: {
          color: string | null;
          icon: string | null;
          id: string;
          location_type_id: string;
          name: string;
          name_en: string | null;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          color?: string | null;
          icon?: string | null;
          id?: string;
          location_type_id: string;
          name: string;
          name_en?: string | null;
          sort_order?: number;
        };
        Update: {
          color?: string | null;
          icon?: string | null;
          id?: string;
          location_type_id?: string;
          name?: string;
          name_en?: string | null;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'categories_location_type_id_fkey';
            columns: ['location_type_id'];
            isOneToOne: false;
            referencedRelation: 'location_types';
            referencedColumns: ['id'];
          },
        ];
      };
      closures: {
        Row: {
          connector_id: string | null;
          created_at: string;
          created_by: string | null;
          edge_id: string | null;
          ends_at: string | null;
          feature_id: string | null;
          id: string;
          reason: string;
          starts_at: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          connector_id?: string | null;
          created_at?: string;
          created_by?: string | null;
          edge_id?: string | null;
          ends_at?: string | null;
          feature_id?: string | null;
          id?: string;
          reason: string;
          starts_at?: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          connector_id?: string | null;
          created_at?: string;
          created_by?: string | null;
          edge_id?: string | null;
          ends_at?: string | null;
          feature_id?: string | null;
          id?: string;
          reason?: string;
          starts_at?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'closures_connector_id_fkey';
            columns: ['connector_id'];
            isOneToOne: false;
            referencedRelation: 'connectors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'closures_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'closures_edge_id_fkey';
            columns: ['edge_id'];
            isOneToOne: false;
            referencedRelation: 'nav_edges';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'closures_feature_id_fkey';
            columns: ['feature_id'];
            isOneToOne: false;
            referencedRelation: 'features';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'closures_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      connector_stops: {
        Row: {
          connector_id: string;
          floor_id: string;
          node_id: string;
          node_reused: boolean;
        };
        ComputedFields: never;
        Insert: {
          connector_id: string;
          floor_id: string;
          node_id: string;
          node_reused?: boolean;
        };
        Update: {
          connector_id?: string;
          floor_id?: string;
          node_id?: string;
          node_reused?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'connector_stops_connector_id_fkey';
            columns: ['connector_id'];
            isOneToOne: false;
            referencedRelation: 'connectors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'connector_stops_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'connector_stops_node_id_fkey';
            columns: ['node_id'];
            isOneToOne: false;
            referencedRelation: 'nav_nodes';
            referencedColumns: ['id'];
          },
        ];
      };
      connectors: {
        Row: {
          access_group_id: string | null;
          created_at: string;
          direction: Database['public']['Enums']['escalator_direction'] | null;
          id: string;
          is_accessible: boolean;
          kind: Database['public']['Enums']['connector_kind'];
          name: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          access_group_id?: string | null;
          created_at?: string;
          direction?: Database['public']['Enums']['escalator_direction'] | null;
          id?: string;
          is_accessible: boolean;
          kind: Database['public']['Enums']['connector_kind'];
          name: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          access_group_id?: string | null;
          created_at?: string;
          direction?: Database['public']['Enums']['escalator_direction'] | null;
          id?: string;
          is_accessible?: boolean;
          kind?: Database['public']['Enums']['connector_kind'];
          name?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'connectors_access_group_id_fkey';
            columns: ['access_group_id'];
            isOneToOne: false;
            referencedRelation: 'access_groups';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'connectors_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      display_settings: {
        Row: {
          branding: NonNullable<Json>;
          camera: Json | null;
          colors: NonNullable<Json>;
          default_mode: Database['public']['Enums']['display_mode'];
          entrances: NonNullable<Json>;
          heights: NonNullable<Json>;
          labels: NonNullable<Json>;
          stack: NonNullable<Json>;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          branding?: NonNullable<Json>;
          camera?: Json | null;
          colors?: NonNullable<Json>;
          default_mode?: Database['public']['Enums']['display_mode'];
          entrances?: NonNullable<Json>;
          heights?: NonNullable<Json>;
          labels?: NonNullable<Json>;
          stack?: NonNullable<Json>;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          branding?: NonNullable<Json>;
          camera?: Json | null;
          colors?: NonNullable<Json>;
          default_mode?: Database['public']['Enums']['display_mode'];
          entrances?: NonNullable<Json>;
          heights?: NonNullable<Json>;
          labels?: NonNullable<Json>;
          stack?: NonNullable<Json>;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'display_settings_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: true;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      edit_locks: {
        Row: {
          floor_id: string;
          last_activity_at: string;
          started_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          floor_id: string;
          last_activity_at?: string;
          started_at?: string;
          user_id: string;
        };
        Update: {
          floor_id?: string;
          last_activity_at?: string;
          started_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'edit_locks_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: true;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'edit_locks_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      eula_acceptances: {
        Row: {
          accepted_at: string;
          accepted_by: string | null;
          id: number;
          instance_id: string;
          license_id: string;
          licensee: string;
          version: string;
        };
        ComputedFields: never;
        Insert: {
          accepted_at?: string;
          accepted_by?: string | null;
          id?: never;
          instance_id: string;
          license_id: string;
          licensee: string;
          version: string;
        };
        Update: {
          accepted_at?: string;
          accepted_by?: string | null;
          id?: never;
          instance_id?: string;
          license_id?: string;
          licensee?: string;
          version?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'eula_acceptances_accepted_by_fkey';
            columns: ['accepted_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      event_locations: {
        Row: {
          event_id: string;
          location_id: string;
        };
        ComputedFields: never;
        Insert: {
          event_id: string;
          location_id: string;
        };
        Update: {
          event_id?: string;
          location_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'event_locations_event_id_fkey';
            columns: ['event_id'];
            isOneToOne: false;
            referencedRelation: 'events';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'event_locations_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
        ];
      };
      events: {
        Row: {
          created_at: string;
          description_en: string | null;
          description_id: string | null;
          ends_at: string;
          floor_id: string | null;
          geom: unknown;
          id: string;
          image_path: string | null;
          kind: Database['public']['Enums']['event_kind'];
          last_ends_at: string;
          link_url: string | null;
          repeat: Database['public']['Enums']['event_repeat'];
          repeat_until: string | null;
          starts_at: string;
          status: Database['public']['Enums']['event_status'];
          summary_en: string | null;
          summary_id: string | null;
          title_en: string | null;
          title_id: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description_en?: string | null;
          description_id?: string | null;
          ends_at: string;
          floor_id?: string | null;
          geom?: unknown;
          id?: string;
          image_path?: string | null;
          kind?: Database['public']['Enums']['event_kind'];
          last_ends_at?: string;
          link_url?: string | null;
          repeat?: Database['public']['Enums']['event_repeat'];
          repeat_until?: string | null;
          starts_at: string;
          status?: Database['public']['Enums']['event_status'];
          summary_en?: string | null;
          summary_id?: string | null;
          title_en?: string | null;
          title_id: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          created_at?: string;
          description_en?: string | null;
          description_id?: string | null;
          ends_at?: string;
          floor_id?: string | null;
          geom?: unknown;
          id?: string;
          image_path?: string | null;
          kind?: Database['public']['Enums']['event_kind'];
          last_ends_at?: string;
          link_url?: string | null;
          repeat?: Database['public']['Enums']['event_repeat'];
          repeat_until?: string | null;
          starts_at?: string;
          status?: Database['public']['Enums']['event_status'];
          summary_en?: string | null;
          summary_id?: string | null;
          title_en?: string | null;
          title_id?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'events_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'events_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      facility_types: {
        Row: {
          created_at: string;
          icon_path: string | null;
          id: string;
          is_safety: boolean;
          name: string;
          sort_order: number;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          icon_path?: string | null;
          id?: string;
          is_safety?: boolean;
          name: string;
          sort_order?: number;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          created_at?: string;
          icon_path?: string | null;
          id?: string;
          is_safety?: boolean;
          name?: string;
          sort_order?: number;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'facility_types_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      features: {
        Row: {
          access_group_id: string | null;
          area_m2: number | null;
          color: string | null;
          created_at: string;
          created_by: string | null;
          facility_type_id: string | null;
          floor_id: string;
          geom: unknown;
          height_m: number | null;
          id: string;
          kind: Database['public']['Enums']['feature_kind'];
          name: string | null;
          props: NonNullable<Json>;
          unit_code: string | null;
          unit_status: Database['public']['Enums']['unit_status'] | null;
          updated_at: string;
          updated_by: string | null;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          access_group_id?: string | null;
          area_m2?: number | null;
          color?: string | null;
          created_at?: string;
          created_by?: string | null;
          facility_type_id?: string | null;
          floor_id: string;
          geom: unknown;
          height_m?: number | null;
          id?: string;
          kind: Database['public']['Enums']['feature_kind'];
          name?: string | null;
          props?: NonNullable<Json>;
          unit_code?: string | null;
          unit_status?: Database['public']['Enums']['unit_status'] | null;
          updated_at?: string;
          updated_by?: string | null;
          venue_id: string;
        };
        Update: {
          access_group_id?: string | null;
          area_m2?: number | null;
          color?: string | null;
          created_at?: string;
          created_by?: string | null;
          facility_type_id?: string | null;
          floor_id?: string;
          geom?: unknown;
          height_m?: number | null;
          id?: string;
          kind?: Database['public']['Enums']['feature_kind'];
          name?: string | null;
          props?: NonNullable<Json>;
          unit_code?: string | null;
          unit_status?: Database['public']['Enums']['unit_status'] | null;
          updated_at?: string;
          updated_by?: string | null;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'features_access_group_id_fkey';
            columns: ['access_group_id'];
            isOneToOne: false;
            referencedRelation: 'access_groups';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'features_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'features_facility_type_id_fkey';
            columns: ['facility_type_id'];
            isOneToOne: false;
            referencedRelation: 'facility_types';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'features_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'features_updated_by_fkey';
            columns: ['updated_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'features_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      field_definitions: {
        Row: {
          field_type: Database['public']['Enums']['field_type'];
          id: string;
          is_required: boolean;
          is_searchable: boolean;
          is_visible: boolean;
          key: string;
          label: string;
          location_type_id: string;
          options: NonNullable<Json>;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          field_type: Database['public']['Enums']['field_type'];
          id?: string;
          is_required?: boolean;
          is_searchable?: boolean;
          is_visible?: boolean;
          key: string;
          label: string;
          location_type_id: string;
          options?: NonNullable<Json>;
          sort_order?: number;
        };
        Update: {
          field_type?: Database['public']['Enums']['field_type'];
          id?: string;
          is_required?: boolean;
          is_searchable?: boolean;
          is_visible?: boolean;
          key?: string;
          label?: string;
          location_type_id?: string;
          options?: NonNullable<Json>;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'field_definitions_location_type_id_fkey';
            columns: ['location_type_id'];
            isOneToOne: false;
            referencedRelation: 'location_types';
            referencedColumns: ['id'];
          },
        ];
      };
      floor_plans: {
        Row: {
          cad_layers: string[];
          corners: Json | null;
          created_at: string;
          floor_id: string;
          id: string;
          is_active: boolean;
          natural_width_m: number | null;
          opacity: number;
          pdf_page: number | null;
          raster_path: string | null;
          source_format: Database['public']['Enums']['floor_plan_format'];
          source_path: string;
          uploaded_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          cad_layers?: string[];
          corners?: Json | null;
          created_at?: string;
          floor_id: string;
          id?: string;
          is_active?: boolean;
          natural_width_m?: number | null;
          opacity?: number;
          pdf_page?: number | null;
          raster_path?: string | null;
          source_format: Database['public']['Enums']['floor_plan_format'];
          source_path: string;
          uploaded_by?: string | null;
        };
        Update: {
          cad_layers?: string[];
          corners?: Json | null;
          created_at?: string;
          floor_id?: string;
          id?: string;
          is_active?: boolean;
          natural_width_m?: number | null;
          opacity?: number;
          pdf_page?: number | null;
          raster_path?: string | null;
          source_format?: Database['public']['Enums']['floor_plan_format'];
          source_path?: string;
          uploaded_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'floor_plans_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'floor_plans_uploaded_by_fkey';
            columns: ['uploaded_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      floors: {
        Row: {
          building_id: string | null;
          created_at: string;
          height_m: number;
          id: string;
          is_outdoor: boolean;
          level: number;
          name: string;
          sort_order: number;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          building_id?: string | null;
          created_at?: string;
          height_m?: number;
          id?: string;
          is_outdoor?: boolean;
          level?: number;
          name: string;
          sort_order?: number;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          building_id?: string | null;
          created_at?: string;
          height_m?: number;
          id?: string;
          is_outdoor?: boolean;
          level?: number;
          name?: string;
          sort_order?: number;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'floors_building_same_venue';
            columns: ['building_id', 'venue_id'];
            isOneToOne: false;
            referencedRelation: 'buildings';
            referencedColumns: ['id', 'venue_id'];
          },
          {
            foreignKeyName: 'floors_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      info_point_devices: {
        Row: {
          info_point_id: string;
          paired_at: string;
          token_hash: string;
        };
        ComputedFields: never;
        Insert: {
          info_point_id: string;
          paired_at?: string;
          token_hash: string;
        };
        Update: {
          info_point_id?: string;
          paired_at?: string;
          token_hash?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'info_point_devices_info_point_id_fkey';
            columns: ['info_point_id'];
            isOneToOne: true;
            referencedRelation: 'info_points';
            referencedColumns: ['id'];
          },
        ];
      };
      info_point_pairing_codes: {
        Row: {
          code_hash: string;
          created_at: string;
          created_by: string | null;
          expires_at: string;
          info_point_id: string;
        };
        ComputedFields: never;
        Insert: {
          code_hash: string;
          created_at?: string;
          created_by?: string | null;
          expires_at: string;
          info_point_id: string;
        };
        Update: {
          code_hash?: string;
          created_at?: string;
          created_by?: string | null;
          expires_at?: string;
          info_point_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'info_point_pairing_codes_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'info_point_pairing_codes_info_point_id_fkey';
            columns: ['info_point_id'];
            isOneToOne: false;
            referencedRelation: 'info_points';
            referencedColumns: ['id'];
          },
        ];
      };
      info_points: {
        Row: {
          code: string;
          created_at: string;
          default_language: Database['public']['Enums']['language_code'];
          default_mode: Database['public']['Enums']['display_mode'];
          floor_id: string;
          force_2d: boolean;
          geom: unknown;
          heading_deg: number;
          id: string;
          idle_seconds: number;
          last_heartbeat_at: string | null;
          loaded_version: number | null;
          name: string;
          node_id: string | null;
          paired_at: string | null;
          playlist_enabled: boolean;
          playlist_event_ids: string[];
          playlist_slide_seconds: number;
          reload_requested_at: string | null;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          created_at?: string;
          default_language?: Database['public']['Enums']['language_code'];
          default_mode?: Database['public']['Enums']['display_mode'];
          floor_id: string;
          force_2d?: boolean;
          geom: unknown;
          heading_deg?: number;
          id?: string;
          idle_seconds?: number;
          last_heartbeat_at?: string | null;
          loaded_version?: number | null;
          name: string;
          node_id?: string | null;
          paired_at?: string | null;
          playlist_enabled?: boolean;
          playlist_event_ids?: string[];
          playlist_slide_seconds?: number;
          reload_requested_at?: string | null;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          code?: string;
          created_at?: string;
          default_language?: Database['public']['Enums']['language_code'];
          default_mode?: Database['public']['Enums']['display_mode'];
          floor_id?: string;
          force_2d?: boolean;
          geom?: unknown;
          heading_deg?: number;
          id?: string;
          idle_seconds?: number;
          last_heartbeat_at?: string | null;
          loaded_version?: number | null;
          name?: string;
          node_id?: string | null;
          paired_at?: string | null;
          playlist_enabled?: boolean;
          playlist_event_ids?: string[];
          playlist_slide_seconds?: number;
          reload_requested_at?: string | null;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'info_points_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'info_points_node_id_fkey';
            columns: ['node_id'];
            isOneToOne: false;
            referencedRelation: 'nav_nodes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'info_points_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      installation: {
        Row: {
          checkin_error: string | null;
          checkin_requested_at: string | null;
          created_at: string;
          id: boolean;
          instance_id: string;
          last_checkin_at: string | null;
          last_seen_at: string | null;
          service_suspended: boolean;
        };
        ComputedFields: never;
        Insert: {
          checkin_error?: string | null;
          checkin_requested_at?: string | null;
          created_at?: string;
          id?: boolean;
          instance_id?: string;
          last_checkin_at?: string | null;
          last_seen_at?: string | null;
          service_suspended?: boolean;
        };
        Update: {
          checkin_error?: string | null;
          checkin_requested_at?: string | null;
          created_at?: string;
          id?: boolean;
          instance_id?: string;
          last_checkin_at?: string | null;
          last_seen_at?: string | null;
          service_suspended?: boolean;
        };
        Relationships: [];
      };
      instruction_templates: {
        Row: {
          action: Database['public']['Enums']['instruction_action'];
          text_en: string;
          text_id: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          action: Database['public']['Enums']['instruction_action'];
          text_en?: string;
          text_id: string;
          venue_id: string;
        };
        Update: {
          action?: Database['public']['Enums']['instruction_action'];
          text_en?: string;
          text_id?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'instruction_templates_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      licenses: {
        Row: {
          activated_at: string;
          id: string;
          is_current: boolean;
          license_id: string;
          payload: NonNullable<Json>;
          signature: string;
          source: Database['public']['Enums']['license_source'];
          status: Database['public']['Enums']['license_status'];
        };
        ComputedFields: never;
        Insert: {
          activated_at?: string;
          id?: string;
          is_current?: boolean;
          license_id: string;
          payload: NonNullable<Json>;
          signature: string;
          source: Database['public']['Enums']['license_source'];
          status: Database['public']['Enums']['license_status'];
        };
        Update: {
          activated_at?: string;
          id?: string;
          is_current?: boolean;
          license_id?: string;
          payload?: NonNullable<Json>;
          signature?: string;
          source?: Database['public']['Enums']['license_source'];
          status?: Database['public']['Enums']['license_status'];
        };
        Relationships: [];
      };
      location_bulk_edits: {
        Row: {
          change: NonNullable<Json>;
          created_at: string;
          created_by: string | null;
          id: string;
          location_count: number;
          previous: NonNullable<Json>;
          seq: number;
          undone_at: string | null;
          undone_by: string | null;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          change: NonNullable<Json>;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          location_count: number;
          previous: NonNullable<Json>;
          seq?: never;
          undone_at?: string | null;
          undone_by?: string | null;
          venue_id: string;
        };
        Update: {
          change?: NonNullable<Json>;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          location_count?: number;
          previous?: NonNullable<Json>;
          seq?: never;
          undone_at?: string | null;
          undone_by?: string | null;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'location_bulk_edits_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'location_bulk_edits_undone_by_fkey';
            columns: ['undone_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'location_bulk_edits_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      location_categories: {
        Row: {
          category_id: string;
          location_id: string;
        };
        ComputedFields: never;
        Insert: {
          category_id: string;
          location_id: string;
        };
        Update: {
          category_id?: string;
          location_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'location_categories_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'location_categories_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
        ];
      };
      location_types: {
        Row: {
          color: string | null;
          created_at: string;
          icon: string | null;
          id: string;
          name: string;
          sort_order: number;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          color?: string | null;
          created_at?: string;
          icon?: string | null;
          id?: string;
          name: string;
          sort_order?: number;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          color?: string | null;
          created_at?: string;
          icon?: string | null;
          id?: string;
          name?: string;
          sort_order?: number;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'location_types_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      location_units: {
        Row: {
          feature_id: string;
          is_primary: boolean;
          location_id: string;
        };
        ComputedFields: never;
        Insert: {
          feature_id: string;
          is_primary?: boolean;
          location_id: string;
        };
        Update: {
          feature_id?: string;
          is_primary?: boolean;
          location_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'location_units_feature_id_fkey';
            columns: ['feature_id'];
            isOneToOne: false;
            referencedRelation: 'features';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'location_units_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
        ];
      };
      locations: {
        Row: {
          code: string | null;
          created_at: string;
          custom_fields: NonNullable<Json>;
          description: string | null;
          description_en: string | null;
          id: string;
          location_type_id: string;
          logo_path: string | null;
          name: string;
          opening_date: string | null;
          photo_paths: string[];
          status: Database['public']['Enums']['location_status'];
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          code?: string | null;
          created_at?: string;
          custom_fields?: NonNullable<Json>;
          description?: string | null;
          description_en?: string | null;
          id?: string;
          location_type_id: string;
          logo_path?: string | null;
          name: string;
          opening_date?: string | null;
          photo_paths?: string[];
          status?: Database['public']['Enums']['location_status'];
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          code?: string | null;
          created_at?: string;
          custom_fields?: NonNullable<Json>;
          description?: string | null;
          description_en?: string | null;
          id?: string;
          location_type_id?: string;
          logo_path?: string | null;
          name?: string;
          opening_date?: string | null;
          photo_paths?: string[];
          status?: Database['public']['Enums']['location_status'];
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'locations_location_type_id_fkey';
            columns: ['location_type_id'];
            isOneToOne: false;
            referencedRelation: 'location_types';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'locations_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      nav_edges: {
        Row: {
          access_group_id: string | null;
          close_time: string | null;
          created_at: string;
          floor_id: string;
          from_node_id: string;
          id: string;
          is_accessible: boolean;
          length_m: number;
          one_way: boolean;
          open_time: string | null;
          to_node_id: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          access_group_id?: string | null;
          close_time?: string | null;
          created_at?: string;
          floor_id: string;
          from_node_id: string;
          id?: string;
          is_accessible?: boolean;
          length_m: number;
          one_way?: boolean;
          open_time?: string | null;
          to_node_id: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          access_group_id?: string | null;
          close_time?: string | null;
          created_at?: string;
          floor_id?: string;
          from_node_id?: string;
          id?: string;
          is_accessible?: boolean;
          length_m?: number;
          one_way?: boolean;
          open_time?: string | null;
          to_node_id?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'nav_edges_access_group_id_fkey';
            columns: ['access_group_id'];
            isOneToOne: false;
            referencedRelation: 'access_groups';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'nav_edges_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'nav_edges_from_node_id_fkey';
            columns: ['from_node_id'];
            isOneToOne: false;
            referencedRelation: 'nav_nodes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'nav_edges_to_node_id_fkey';
            columns: ['to_node_id'];
            isOneToOne: false;
            referencedRelation: 'nav_nodes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'nav_edges_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      nav_nodes: {
        Row: {
          created_at: string;
          feature_id: string | null;
          floor_id: string;
          geom: unknown;
          id: string;
          role: Database['public']['Enums']['node_role'];
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          feature_id?: string | null;
          floor_id: string;
          geom: unknown;
          id?: string;
          role?: Database['public']['Enums']['node_role'];
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          created_at?: string;
          feature_id?: string | null;
          floor_id?: string;
          geom?: unknown;
          id?: string;
          role?: Database['public']['Enums']['node_role'];
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'nav_nodes_feature_id_fkey';
            columns: ['feature_id'];
            isOneToOne: false;
            referencedRelation: 'features';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'nav_nodes_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'nav_nodes_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      notification_preferences: {
        Row: {
          enabled: boolean;
          kind: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          enabled: boolean;
          kind: string;
          updated_at?: string;
          user_id?: string;
        };
        Update: {
          enabled?: boolean;
          kind?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'notification_preferences_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      opening_hours: {
        Row: {
          closes_at: string | null;
          id: string;
          is_closed: boolean;
          location_id: string;
          opens_at: string | null;
          special_date: string | null;
          weekday: number | null;
        };
        ComputedFields: never;
        Insert: {
          closes_at?: string | null;
          id?: string;
          is_closed?: boolean;
          location_id: string;
          opens_at?: string | null;
          special_date?: string | null;
          weekday?: number | null;
        };
        Update: {
          closes_at?: string | null;
          id?: string;
          is_closed?: boolean;
          location_id?: string;
          opens_at?: string | null;
          special_date?: string | null;
          weekday?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'opening_hours_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
        ];
      };
      origin_points: {
        Row: {
          created_at: string;
          floor_id: string;
          geom: unknown;
          heading_deg: number;
          id: string;
          name: string;
          node_id: string | null;
          public_code: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          floor_id: string;
          geom: unknown;
          heading_deg?: number;
          id?: string;
          name: string;
          node_id?: string | null;
          public_code?: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          created_at?: string;
          floor_id?: string;
          geom?: unknown;
          heading_deg?: number;
          id?: string;
          name?: string;
          node_id?: string | null;
          public_code?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'origin_points_floor_id_fkey';
            columns: ['floor_id'];
            isOneToOne: false;
            referencedRelation: 'floors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'origin_points_node_id_fkey';
            columns: ['node_id'];
            isOneToOne: false;
            referencedRelation: 'nav_nodes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'origin_points_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      placement_locations: {
        Row: {
          location_id: string;
          placement_id: string;
        };
        ComputedFields: never;
        Insert: {
          location_id: string;
          placement_id: string;
        };
        Update: {
          location_id?: string;
          placement_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'placement_locations_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'placement_locations_placement_id_fkey';
            columns: ['placement_id'];
            isOneToOne: false;
            referencedRelation: 'placements';
            referencedColumns: ['id'];
          },
        ];
      };
      placements: {
        Row: {
          advertiser_name: string;
          created_at: string;
          ends_at: string;
          id: string;
          image_path: string | null;
          kind: Database['public']['Enums']['placement_kind'];
          link_url: string | null;
          location_id: string | null;
          moderated_at: string | null;
          moderated_by: string | null;
          priority: number;
          reject_reason: string | null;
          slot: Database['public']['Enums']['placement_slot'];
          starts_at: string;
          status: Database['public']['Enums']['placement_status'];
          summary_en: string | null;
          summary_id: string | null;
          title_en: string | null;
          title_id: string;
          updated_at: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          advertiser_name: string;
          created_at?: string;
          ends_at: string;
          id?: string;
          image_path?: string | null;
          kind?: Database['public']['Enums']['placement_kind'];
          link_url?: string | null;
          location_id?: string | null;
          moderated_at?: string | null;
          moderated_by?: string | null;
          priority?: number;
          reject_reason?: string | null;
          slot: Database['public']['Enums']['placement_slot'];
          starts_at: string;
          status?: Database['public']['Enums']['placement_status'];
          summary_en?: string | null;
          summary_id?: string | null;
          title_en?: string | null;
          title_id: string;
          updated_at?: string;
          venue_id: string;
        };
        Update: {
          advertiser_name?: string;
          created_at?: string;
          ends_at?: string;
          id?: string;
          image_path?: string | null;
          kind?: Database['public']['Enums']['placement_kind'];
          link_url?: string | null;
          location_id?: string | null;
          moderated_at?: string | null;
          moderated_by?: string | null;
          priority?: number;
          reject_reason?: string | null;
          slot?: Database['public']['Enums']['placement_slot'];
          starts_at?: string;
          status?: Database['public']['Enums']['placement_status'];
          summary_en?: string | null;
          summary_id?: string | null;
          title_en?: string | null;
          title_id?: string;
          updated_at?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'placements_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'placements_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      profiles: {
        Row: {
          all_venues: boolean;
          created_at: string;
          email: string;
          failed_login_count: number;
          full_name: string;
          is_active: boolean;
          locked_until: string | null;
          module_permissions: string[] | null;
          role: Database['public']['Enums']['app_role'];
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          all_venues?: boolean;
          created_at?: string;
          email: string;
          failed_login_count?: number;
          full_name: string;
          is_active?: boolean;
          locked_until?: string | null;
          module_permissions?: string[] | null;
          role?: Database['public']['Enums']['app_role'];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          all_venues?: boolean;
          created_at?: string;
          email?: string;
          failed_login_count?: number;
          full_name?: string;
          is_active?: boolean;
          locked_until?: string | null;
          module_permissions?: string[] | null;
          role?: Database['public']['Enums']['app_role'];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      publications: {
        Row: {
          id: string;
          is_active: boolean;
          notes: string | null;
          origin: Database['public']['Enums']['publication_origin'];
          published_at: string;
          published_by: string | null;
          snapshot_path: string;
          source_version: number | null;
          venue_id: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          origin?: Database['public']['Enums']['publication_origin'];
          published_at?: string;
          published_by?: string | null;
          snapshot_path: string;
          source_version?: number | null;
          venue_id: string;
          version: number;
        };
        Update: {
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          origin?: Database['public']['Enums']['publication_origin'];
          published_at?: string;
          published_by?: string | null;
          snapshot_path?: string;
          source_version?: number | null;
          venue_id?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'publications_published_by_fkey';
            columns: ['published_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'publications_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      publish_schedules: {
        Row: {
          cancelled_by: string | null;
          created_at: string;
          created_by: string;
          error: string | null;
          finished_at: string | null;
          id: string;
          notes: string | null;
          publication_id: string | null;
          publication_version: number | null;
          run_at: string;
          started_at: string | null;
          status: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          cancelled_by?: string | null;
          created_at?: string;
          created_by: string;
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          notes?: string | null;
          publication_id?: string | null;
          publication_version?: number | null;
          run_at: string;
          started_at?: string | null;
          status?: string;
          venue_id: string;
        };
        Update: {
          cancelled_by?: string | null;
          created_at?: string;
          created_by?: string;
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          notes?: string | null;
          publication_id?: string | null;
          publication_version?: number | null;
          run_at?: string;
          started_at?: string | null;
          status?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'publish_schedules_cancelled_by_fkey';
            columns: ['cancelled_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'publish_schedules_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'publish_schedules_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      search_aliases: {
        Row: {
          category_id: string | null;
          facility_type_id: string | null;
          id: string;
          keyword: string;
          location_id: string | null;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          category_id?: string | null;
          facility_type_id?: string | null;
          id?: string;
          keyword: string;
          location_id?: string | null;
          venue_id: string;
        };
        Update: {
          category_id?: string | null;
          facility_type_id?: string | null;
          id?: string;
          keyword?: string;
          location_id?: string | null;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'search_aliases_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'search_aliases_facility_type_id_fkey';
            columns: ['facility_type_id'];
            isOneToOne: false;
            referencedRelation: 'facility_types';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'search_aliases_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'locations';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'search_aliases_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      system_settings: {
        Row: {
          analytics_daily_retention_days: number;
          analytics_enabled: boolean;
          analytics_min_group_size: number;
          analytics_notice_en: string;
          analytics_notice_id: string;
          analytics_raw_retention_days: number;
          audit_retention_days: number;
          basemap_attribution: string | null;
          basemap_tile_url: string | null;
          default_language: Database['public']['Enums']['language_code'];
          default_timezone: string;
          id: boolean;
          mfa_required_roles: Database['public']['Enums']['app_role'][];
          public_visitor_url: string | null;
          smtp_from: string | null;
          smtp_host: string | null;
          smtp_port: number | null;
          smtp_username: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          analytics_daily_retention_days?: number;
          analytics_enabled?: boolean;
          analytics_min_group_size?: number;
          analytics_notice_en?: string;
          analytics_notice_id?: string;
          analytics_raw_retention_days?: number;
          audit_retention_days?: number;
          basemap_attribution?: string | null;
          basemap_tile_url?: string | null;
          default_language?: Database['public']['Enums']['language_code'];
          default_timezone?: string;
          id?: boolean;
          mfa_required_roles?: Database['public']['Enums']['app_role'][];
          public_visitor_url?: string | null;
          smtp_from?: string | null;
          smtp_host?: string | null;
          smtp_port?: number | null;
          smtp_username?: string | null;
          updated_at?: string;
        };
        Update: {
          analytics_daily_retention_days?: number;
          analytics_enabled?: boolean;
          analytics_min_group_size?: number;
          analytics_notice_en?: string;
          analytics_notice_id?: string;
          analytics_raw_retention_days?: number;
          audit_retention_days?: number;
          basemap_attribution?: string | null;
          basemap_tile_url?: string | null;
          default_language?: Database['public']['Enums']['language_code'];
          default_timezone?: string;
          id?: boolean;
          mfa_required_roles?: Database['public']['Enums']['app_role'][];
          public_visitor_url?: string | null;
          smtp_from?: string | null;
          smtp_host?: string | null;
          smtp_port?: number | null;
          smtp_username?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      tour_progress: {
        Row: {
          seen_at: string;
          tour_key: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          seen_at?: string;
          tour_key: string;
          user_id?: string;
        };
        Update: {
          seen_at?: string;
          tour_key?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'tour_progress_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
      venue_members: {
        Row: {
          created_at: string;
          user_id: string;
          venue_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          user_id: string;
          venue_id: string;
        };
        Update: {
          created_at?: string;
          user_id?: string;
          venue_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'venue_members_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'venue_members_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
        ];
      };
      venues: {
        Row: {
          address: string | null;
          center: unknown;
          created_at: string;
          default_building_id: string | null;
          id: string;
          info_point_pairing_required: boolean;
          is_private: boolean;
          logo_path: string | null;
          name: string;
          slug: string | null;
          timezone: string;
          updated_at: string;
          venue_type: Database['public']['Enums']['venue_type'];
        };
        ComputedFields: never;
        Insert: {
          address?: string | null;
          center?: unknown;
          created_at?: string;
          default_building_id?: string | null;
          id?: string;
          info_point_pairing_required?: boolean;
          is_private?: boolean;
          logo_path?: string | null;
          name: string;
          slug?: string | null;
          timezone?: string;
          updated_at?: string;
          venue_type?: Database['public']['Enums']['venue_type'];
        };
        Update: {
          address?: string | null;
          center?: unknown;
          created_at?: string;
          default_building_id?: string | null;
          id?: string;
          info_point_pairing_required?: boolean;
          is_private?: boolean;
          logo_path?: string | null;
          name?: string;
          slug?: string | null;
          timezone?: string;
          updated_at?: string;
          venue_type?: Database['public']['Enums']['venue_type'];
        };
        Relationships: [
          {
            foreignKeyName: 'venues_default_building_fk';
            columns: ['default_building_id'];
            isOneToOne: false;
            referencedRelation: 'buildings';
            referencedColumns: ['id'];
          },
        ];
      };
      webhook_deliveries: {
        Row: {
          attempts: number;
          created_at: string;
          delivered_at: string | null;
          error: string | null;
          event: string;
          id: string;
          last_attempt_at: string | null;
          next_attempt_at: string;
          payload: NonNullable<Json>;
          response_ms: number | null;
          response_status: number | null;
          status: string;
          venue_id: string | null;
          webhook_id: string;
        };
        ComputedFields: never;
        Insert: {
          attempts?: number;
          created_at?: string;
          delivered_at?: string | null;
          error?: string | null;
          event: string;
          id?: string;
          last_attempt_at?: string | null;
          next_attempt_at?: string;
          payload: NonNullable<Json>;
          response_ms?: number | null;
          response_status?: number | null;
          status?: string;
          venue_id?: string | null;
          webhook_id: string;
        };
        Update: {
          attempts?: number;
          created_at?: string;
          delivered_at?: string | null;
          error?: string | null;
          event?: string;
          id?: string;
          last_attempt_at?: string | null;
          next_attempt_at?: string;
          payload?: NonNullable<Json>;
          response_ms?: number | null;
          response_status?: number | null;
          status?: string;
          venue_id?: string | null;
          webhook_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'webhook_deliveries_venue_id_fkey';
            columns: ['venue_id'];
            isOneToOne: false;
            referencedRelation: 'venues';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'webhook_deliveries_webhook_id_fkey';
            columns: ['webhook_id'];
            isOneToOne: false;
            referencedRelation: 'webhooks';
            referencedColumns: ['id'];
          },
        ];
      };
      webhooks: {
        Row: {
          active: boolean;
          created_at: string;
          created_by: string | null;
          events: string[];
          id: string;
          name: string;
          secret: string;
          updated_at: string;
          url: string;
          venue_ids: string[] | null;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          created_at?: string;
          created_by?: string | null;
          events: string[];
          id?: string;
          name: string;
          secret: string;
          updated_at?: string;
          url: string;
          venue_ids?: string[] | null;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          created_by?: string | null;
          events?: string[];
          id?: string;
          name?: string;
          secret?: string;
          updated_at?: string;
          url?: string;
          venue_ids?: string[] | null;
        };
        Relationships: [
          {
            foreignKeyName: 'webhooks_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['user_id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      acquire_edit_lock: {
        Args: { p_floor_id: string };
        Returns: {
          full_name: string;
          last_activity_at: string;
          started_at: string;
          user_id: string;
        }[];
      };
      analytics_config: { Args: Record<PropertyKey, never>; Returns: Json };
      analytics_facts: {
        Args: { p_from: string; p_to: string; p_venue: string };
        Returns: {
          count: number;
          day: string;
          key: string;
          metric: string;
        }[];
      };
      analytics_ingest: { Args: { p_events: Json; p_venue: string }; Returns: number };
      api_authenticate: { Args: { p_key: string }; Returns: Json };
      api_categories: { Args: { p_key_id: string; p_venue_id: string }; Returns: Json };
      api_closures: { Args: { p_key_id: string; p_venue_id: string }; Returns: Json };
      api_create_closures: {
        Args: { p_input: Json; p_key_id: string; p_venue_id: string };
        Returns: Json;
      };
      api_end_closure: {
        Args: { p_closure_id: string; p_key_id: string; p_venue_id: string };
        Returns: Json;
      };
      api_locations: {
        Args: { p_code?: string; p_key_id: string; p_venue_id: string };
        Returns: Json;
      };
      api_upsert_locations: {
        Args: { p_key_id: string; p_rows: Json; p_venue_id: string };
        Returns: Json;
      };
      api_venues: { Args: { p_key_id: string }; Returns: Json };
      apply_template: {
        Args: {
          p_template: Json;
          p_venue_id: string;
          p_venue_type: Database['public']['Enums']['venue_type'];
        };
        Returns: undefined;
      };
      bulk_edit_locations: {
        Args: { p_change: Json; p_location_ids: string[]; p_venue_id: string };
        Returns: string;
      };
      cancel_publish_schedule: {
        Args: { p_schedule_id: string };
        Returns: {
          cancelled_by: string | null;
          created_at: string;
          created_by: string;
          error: string | null;
          finished_at: string | null;
          id: string;
          notes: string | null;
          publication_id: string | null;
          publication_version: number | null;
          run_at: string;
          started_at: string | null;
          status: string;
          venue_id: string;
        };
        SetofOptions: {
          from: '*';
          to: 'publish_schedules';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      create_api_key: {
        Args: { p_name: string; p_scopes: string[]; p_venue_ids?: string[] };
        Returns: Json;
      };
      create_info_point_pairing_code: {
        Args: { p_info_point_id: string };
        Returns: {
          code: string;
          expires_at: string;
        }[];
      };
      create_webhook: {
        Args: { p_events: string[]; p_name: string; p_url: string; p_venue_ids?: string[] };
        Returns: Json;
      };
      crowd_facts: {
        Args: { p_from: string; p_to: string; p_venue: string };
        Returns: {
          count: number;
          key: string;
          metric: string;
        }[];
      };
      delete_connector: { Args: { p_id: string }; Returns: undefined };
      delete_webhook: { Args: { p_id: string }; Returns: undefined };
      duplicate_floor: {
        Args: {
          p_code_find?: string;
          p_code_replace?: string;
          p_floor_id: string;
          p_level: number;
          p_name: string;
        };
        Returns: string;
      };
      eula_status: { Args: Record<PropertyKey, never>; Returns: string };
      hosting_lifecycle_authorized: { Args: { p_secret: string }; Returns: boolean };
      hosting_lifecycle_expired: {
        Args: Record<PropertyKey, never>;
        Returns: {
          slug: string;
          venue_id: string;
        }[];
      };
      hosting_lifecycle_files: {
        Args: { p_venue_id: string };
        Returns: {
          bucket_id: string;
          name: string;
        }[];
      };
      hosting_lifecycle_forget: { Args: Record<PropertyKey, never>; Returns: number };
      hosting_lifecycle_lock: {
        Args: Record<PropertyKey, never>;
        Returns: {
          delete_at: string;
          request_id: string;
          venue_id: string;
        }[];
      };
      hosting_lifecycle_locked_venues: {
        Args: Record<PropertyKey, never>;
        Returns: {
          venue_id: string;
        }[];
      };
      hosting_lifecycle_purge: { Args: { p_venue_id: string }; Returns: undefined };
      hosting_lifecycle_remind: {
        Args: Record<PropertyKey, never>;
        Returns: {
          ends_at: string;
          request_id: string;
          venue_id: string;
        }[];
      };
      hosting_provision_trial: {
        Args: {
          p_outdoor_placeholder: string;
          p_request_id: string;
          p_rows: Json;
          p_user_id: string;
          p_venue: Json;
        };
        Returns: {
          ends_at: string;
          slug: string;
          venue_id: string;
        }[];
      };
      hosting_queue_next: { Args: Record<PropertyKey, never>; Returns: string };
      hosting_request_create: {
        Args: { p_ip: string; p_request: Json; p_token_hash: string };
        Returns: string;
      };
      hosting_request_get: {
        Args: { p_request_id: string };
        Returns: {
          building_size: string;
          building_type: string;
          email: string;
          id: string;
          institution: string;
          language: string;
          name: string;
          phone: string;
          status: string;
          title: string;
        }[];
      };
      hosting_request_requeue: { Args: { p_request_id: string }; Returns: undefined };
      hosting_request_verify: {
        Args: { p_token_hash: string };
        Returns: {
          outcome: string;
          request_id: string;
        }[];
      };
      import_locations: {
        Args: { p_location_type_id: string; p_rows: Json; p_venue_id: string };
        Returns: number;
      };
      info_point_heartbeat: {
        Args: { p_code: string; p_loaded_version: number; p_token: string; p_venue_id: string };
        Returns: {
          reload_requested_at: string;
          status: string;
        }[];
      };
      license_checkin_claim: {
        Args: { p_manual: boolean };
        Returns: {
          instance_id: string;
          license_id: string;
        }[];
      };
      license_checkin_confirmed: {
        Args: {
          p_license_id: string;
          p_payload?: Json;
          p_server_time: string;
          p_signature?: string;
        };
        Returns: string;
      };
      license_checkin_failed: { Args: { p_error: string }; Returns: string };
      license_checkin_overdue_since: { Args: Record<PropertyKey, never>; Returns: string };
      license_checkin_revoked: {
        Args: { p_license_id: string; p_server_time: string };
        Returns: string;
      };
      license_features: { Args: Record<PropertyKey, never>; Returns: string[] };
      license_import_check: { Args: { p_rows: number }; Returns: undefined };
      license_install: {
        Args: {
          p_actor_id?: string;
          p_eula_version?: string;
          p_license_id: string;
          p_payload: Json;
          p_signature: string;
          p_source: Database['public']['Enums']['license_source'];
        };
        Returns: undefined;
      };
      license_service_mark: { Args: { p_suspended: boolean }; Returns: undefined };
      license_service_state: {
        Args: Record<PropertyKey, never>;
        Returns: {
          active: boolean;
          venue_id: string;
          version: number;
        }[];
      };
      license_status: {
        Args: Record<PropertyKey, never>;
        Returns: {
          instance_id: string;
          is_trial: boolean;
          needs_admin: boolean;
          state: string;
        }[];
      };
      license_upload_check: { Args: { p_bytes: number }; Returns: undefined };
      license_usage: {
        Args: Record<PropertyKey, never>;
        Returns: {
          kind: string;
          quota: number;
          used: number;
        }[];
      };
      license_valid_until: { Args: Record<PropertyKey, never>; Returns: string };
      live_placements: {
        Args: { p_venue: string };
        Returns: {
          advertiser_name: string;
          ends_at: string;
          featured_location_ids: string[];
          id: string;
          image_path: string;
          kind: Database['public']['Enums']['placement_kind'];
          link_url: string;
          location_id: string;
          priority: number;
          slot: Database['public']['Enums']['placement_slot'];
          starts_at: string;
          summary_en: string;
          summary_id: string;
          title_en: string;
          title_id: string;
          venue_id: string;
        }[];
      };
      media_assets: {
        Args: { p_venue_id: string };
        Returns: {
          bucket: string;
          created_at: string;
          mime_type: string;
          path: string;
          size_bytes: number;
          usages: Json;
        }[];
      };
      mfa_recover: { Args: { p_code: string }; Returns: boolean };
      mfa_recovery_codes_generate: { Args: Record<PropertyKey, never>; Returns: string[] };
      mfa_recovery_codes_left: { Args: Record<PropertyKey, never>; Returns: number };
      mfa_status: {
        Args: Record<PropertyKey, never>;
        Returns: {
          aal: string;
          has_totp: boolean;
          password_missing: boolean;
          required: boolean;
          role_required: boolean;
          satisfied: boolean;
        }[];
      };
      notification_unsubscribe: { Args: { p_apply: boolean; p_token: string }; Returns: string };
      pair_info_point: {
        Args: { p_code: string };
        Returns: {
          info_point_code: string;
          token: string;
          venue_id: string;
        }[];
      };
      ping_webhook: { Args: { p_id: string }; Returns: string };
      placement_facts: {
        Args: { p_from: string; p_to: string; p_venue: string };
        Returns: {
          count: number;
          key: string;
          metric: string;
        }[];
      };
      public_visitor_url: { Args: Record<PropertyKey, never>; Returns: string };
      publish_abort: { Args: { p_publication_id: string }; Returns: undefined };
      publish_begin: {
        Args: { p_notes?: string; p_source_version?: number; p_venue_id: string };
        Returns: {
          publication_id: string;
          published_at: string;
          version: number;
        }[];
      };
      publish_commit: { Args: { p_publication_id: string }; Returns: undefined };
      publish_schedule_authorized: { Args: { p_secret: string }; Returns: boolean };
      publish_schedules_due: {
        Args: Record<PropertyKey, never>;
        Returns: {
          id: string;
          venue_id: string;
        }[];
      };
      redeliver_webhook: { Args: { p_delivery_id: string }; Returns: undefined };
      release_edit_lock: { Args: { p_floor_id: string }; Returns: undefined };
      remove_field_definition: { Args: { p_id: string }; Returns: undefined };
      request_info_point_reload: {
        Args: { p_info_point_id?: string; p_venue_id: string };
        Returns: number;
      };
      revoke_api_key: { Args: { p_id: string }; Returns: undefined };
      revoke_info_point_device: { Args: { p_info_point_id: string }; Returns: undefined };
      rotate_webhook_secret: { Args: { p_id: string }; Returns: string };
      save_connector: {
        Args: {
          p_direction?: Database['public']['Enums']['escalator_direction'];
          p_floor_ids: string[];
          p_id: string;
          p_is_accessible: boolean;
          p_kind: Database['public']['Enums']['connector_kind'];
          p_lat: number;
          p_lng: number;
          p_name: string;
          p_venue_id: string;
        };
        Returns: {
          floor_id: string;
          node_id: string;
        }[];
      };
      save_location: {
        Args: {
          p_category_ids: string[];
          p_code?: string;
          p_custom_fields?: Json;
          p_description?: string;
          p_hours?: Json;
          p_id: string;
          p_location_type_id: string;
          p_logo_path?: string;
          p_name: string;
          p_opening_date?: string;
          p_photo_paths: string[];
          p_primary_unit_id?: string;
          p_status?: Database['public']['Enums']['location_status'];
          p_unit_ids: string[];
          p_venue_id: string;
        };
        Returns: string;
      };
      schedule_publish: {
        Args: { p_notes?: string; p_run_at: string; p_venue_id: string };
        Returns: {
          cancelled_by: string | null;
          created_at: string;
          created_by: string;
          error: string | null;
          finished_at: string | null;
          id: string;
          notes: string | null;
          publication_id: string | null;
          publication_version: number | null;
          run_at: string;
          started_at: string | null;
          status: string;
          venue_id: string;
        };
        SetofOptions: {
          from: '*';
          to: 'publish_schedules';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      scheduled_publish_begin: {
        Args: { p_schedule_id: string };
        Returns: {
          notes: string;
          publication_id: string;
          published_at: string;
          venue_id: string;
          version: number;
        }[];
      };
      scheduled_publish_finish: {
        Args: { p_error?: string; p_schedule_id: string };
        Returns: boolean;
      };
      search_audit_events: {
        Args: {
          p_actions?: string[];
          p_from?: string;
          p_modules?: string[];
          p_query?: string;
          p_time_zone?: string;
          p_to?: string;
          p_user_id?: string;
        };
        Returns: {
          action: string;
          details: NonNullable<Json>;
          entity: string | null;
          entity_id: string | null;
          id: number;
          module: string | null;
          occurred_at: string;
          search_text: string | null;
          user_id: string | null;
        }[];
        SetofOptions: {
          from: '*';
          to: 'audit_events';
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      search_closures: {
        Args: {
          p_from?: string;
          p_query?: string;
          p_states?: string[];
          p_time_zone?: string;
          p_to?: string;
          p_venue_id: string;
        };
        Returns: {
          connector_id: string | null;
          created_at: string;
          created_by: string | null;
          edge_id: string | null;
          ends_at: string | null;
          feature_id: string | null;
          id: string;
          reason: string;
          starts_at: string;
          updated_at: string;
          venue_id: string;
        }[];
        SetofOptions: {
          from: '*';
          to: 'closures';
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      search_locations: {
        Args: {
          p_building?: string;
          p_category_id?: string;
          p_floor_id?: string;
          p_query?: string;
          p_statuses?: Database['public']['Enums']['location_status'][];
          p_type_id?: string;
          p_unlinked_only?: boolean;
          p_venue_id: string;
        };
        Returns: {
          code: string | null;
          created_at: string;
          custom_fields: NonNullable<Json>;
          description: string | null;
          description_en: string | null;
          id: string;
          location_type_id: string;
          logo_path: string | null;
          name: string;
          opening_date: string | null;
          photo_paths: string[];
          status: Database['public']['Enums']['location_status'];
          updated_at: string;
          venue_id: string;
        }[];
        SetofOptions: {
          from: '*';
          to: 'locations';
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      search_publications: {
        Args: {
          p_from?: string;
          p_query?: string;
          p_time_zone?: string;
          p_to?: string;
          p_venue_id: string;
        };
        Returns: {
          id: string;
          is_active: boolean;
          notes: string | null;
          origin: Database['public']['Enums']['publication_origin'];
          published_at: string;
          published_by: string | null;
          snapshot_path: string;
          source_version: number | null;
          venue_id: string;
          version: number;
        }[];
        SetofOptions: {
          from: '*';
          to: 'publications';
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      set_search_aliases: {
        Args: {
          p_keywords: string[];
          p_target_id: string;
          p_target_kind: string;
          p_venue_id: string;
        };
        Returns: undefined;
      };
      set_smtp_password: { Args: { p_password: string }; Returns: undefined };
      set_venue_privacy: { Args: { p_private: boolean; p_venue_id: string }; Returns: boolean };
      smtp_password_for_sending: { Args: Record<PropertyKey, never>; Returns: string };
      smtp_password_is_set: { Args: Record<PropertyKey, never>; Returns: boolean };
      sso_account_register: {
        Args: {
          p_email: string;
          p_full_name: string;
          p_provider_id: string;
          p_role: Database['public']['Enums']['app_role'];
        };
        Returns: string;
      };
      sso_accounts_list: {
        Args: Record<PropertyKey, never>;
        Returns: {
          email: string;
          full_name: string;
          is_active: boolean;
          last_sign_in_at: string;
          provider_id: string;
          role: Database['public']['Enums']['app_role'];
          user_id: string;
        }[];
      };
      sso_login_available: { Args: Record<PropertyKey, never>; Returns: boolean };
      sso_providers_list: {
        Args: Record<PropertyKey, never>;
        Returns: {
          accounts: number;
          created_at: string;
          domains: string[];
          entity_id: string;
          id: string;
        }[];
      };
      system_health: { Args: Record<PropertyKey, never>; Returns: Json };
      take_over_edit_lock: { Args: { p_floor_id: string }; Returns: undefined };
      trial_status: {
        Args: Record<PropertyKey, never>;
        Returns: {
          ends_at: string;
          locked: boolean;
          venue_id: string;
        }[];
      };
      undo_location_bulk_edit: { Args: { p_id: string }; Returns: number };
      update_webhook: {
        Args: {
          p_active: boolean;
          p_events: string[];
          p_id: string;
          p_name: string;
          p_url: string;
          p_venue_ids: string[];
        };
        Returns: undefined;
      };
      user_data_delete: { Args: { p_user_id: string }; Returns: undefined };
      user_data_export: { Args: { p_user_id: string }; Returns: Json };
      user_invite_check: {
        Args: { p_role: Database['public']['Enums']['app_role'] };
        Returns: string;
      };
      user_mfa_list: {
        Args: Record<PropertyKey, never>;
        Returns: {
          user_id: string;
        }[];
      };
      user_mfa_reset: { Args: { p_user_id: string }; Returns: undefined };
      vendor_access: { Args: Record<PropertyKey, never>; Returns: string };
      vendor_block: { Args: { p_note?: string; p_value: string }; Returns: string };
      vendor_blocklist: {
        Args: Record<PropertyKey, never>;
        Returns: {
          created_at: string;
          kind: string;
          note: string;
          value: string;
        }[];
      };
      vendor_capacity: { Args: Record<PropertyKey, never>; Returns: number };
      vendor_checkin: {
        Args: { p_instance_id: string; p_ip?: string; p_license_id: string; p_version?: string };
        Returns: {
          file: Json;
          outcome: string;
        }[];
      };
      vendor_checkins: {
        Args: { p_installation_id: string; p_limit?: number };
        Returns: {
          created_at: string;
          ip_address: string;
          version: string;
        }[];
      };
      vendor_client_create: {
        Args: { p_email: string; p_institution: string; p_name: string; p_phone?: string };
        Returns: string;
      };
      vendor_clients: {
        Args: Record<PropertyKey, never>;
        Returns: {
          created_at: string;
          email: string;
          id: string;
          installations_count: number;
          institution: string;
          name: string;
          phone: string;
        }[];
      };
      vendor_installation_create: {
        Args: { p_client_id: string; p_instance_id: string; p_name: string };
        Returns: string;
      };
      vendor_installations: {
        Args: Record<PropertyKey, never>;
        Returns: {
          client_id: string;
          client_name: string;
          created_at: string;
          id: string;
          instance_id: string;
          last_checkin_at: string;
          last_version: string;
          license_revoked: boolean;
          name: string;
          plan: string;
          valid_from: string;
          valid_until: string;
        }[];
      };
      vendor_license_key_claim: {
        Args: { p_instance_id: string; p_key: string };
        Returns: {
          client: string;
          duration_days: number;
          features: Json;
          file: Json;
          installation_id: string;
          outcome: string;
          plan: string;
          quota: Json;
        }[];
      };
      vendor_license_key_create: {
        Args: {
          p_client_id: string;
          p_duration_days: number;
          p_features: Json;
          p_plan: string;
          p_quota: Json;
        };
        Returns: string;
      };
      vendor_license_key_record: {
        Args: { p_key: string; p_payload: Json; p_signature: string };
        Returns: undefined;
      };
      vendor_license_key_revoke: { Args: { p_key_id: string }; Returns: undefined };
      vendor_license_keys: {
        Args: { p_client_id: string };
        Returns: {
          activated_at: string;
          created_at: string;
          created_by_email: string;
          duration_days: number;
          features: Json;
          id: string;
          installation_name: string;
          instance_id: string;
          key_hint: string;
          license_id: string;
          plan: string;
          quota: Json;
          revoked_at: string;
          status: string;
        }[];
      };
      vendor_license_record: {
        Args: { p_actor: string; p_installation_id: string; p_payload: Json; p_signature: string };
        Returns: undefined;
      };
      vendor_license_revoke: { Args: { p_license_id: string }; Returns: undefined };
      vendor_license_target: {
        Args: { p_installation_id: string };
        Returns: {
          client: string;
          instance_id: string;
        }[];
      };
      vendor_licenses: {
        Args: { p_installation_id: string };
        Returns: {
          file: Json;
          id: string;
          issued_at: string;
          issued_by_email: string;
          license_id: string;
          plan: string;
          revoked_at: string;
          status: string;
          valid_from: string;
          valid_until: string;
        }[];
      };
      vendor_release_add: {
        Args: {
          p_download_url: string;
          p_notes: string;
          p_released_on: string;
          p_sha256: string;
          p_version: string;
        };
        Returns: string;
      };
      vendor_release_remove: { Args: { p_release_id: string }; Returns: undefined };
      vendor_releases: {
        Args: Record<PropertyKey, never>;
        Returns: {
          created_at: string;
          created_by_email: string;
          download_url: string;
          id: string;
          notes: string;
          released_on: string;
          sha256: string;
          version: string;
        }[];
      };
      vendor_requests: {
        Args: Record<PropertyKey, never>;
        Returns: {
          building_size: string;
          building_type: string;
          created_at: string;
          email: string;
          ends_at: string;
          extended_days: number;
          id: string;
          institution: string;
          language: string;
          last_published_at: string;
          locked_at: string;
          name: string;
          phone: string;
          published_versions: number;
          queued_at: string;
          reject_reason: string;
          slug: string;
          started_at: string;
          status: string;
          title: string;
          venue_id: string;
          verified_at: string;
        }[];
      };
      vendor_trial_approve: {
        Args: {
          p_actor: string;
          p_installation_id: string;
          p_payload: Json;
          p_request_id: string;
          p_signature: string;
        };
        Returns: undefined;
      };
      vendor_trial_delete: { Args: { p_venue_id: string }; Returns: undefined };
      vendor_trial_extend: { Args: { p_days: number; p_venue_id: string }; Returns: string };
      vendor_trial_lock: { Args: { p_venue_id: string }; Returns: undefined };
      vendor_trial_prepare: {
        Args: { p_request_id: string };
        Returns: {
          client: string;
          email: string;
          installation_id: string;
          instance_id: string;
          name: string;
        }[];
      };
      vendor_trial_reject: {
        Args: { p_reason: string; p_request_id: string };
        Returns: {
          email: string;
          institution: string;
          name: string;
        }[];
      };
      vendor_trial_requests: {
        Args: Record<PropertyKey, never>;
        Returns: {
          created_at: string;
          decided_at: string;
          decided_by_email: string;
          email: string;
          id: string;
          instance_id: string;
          institution: string;
          license_id: string;
          name: string;
          reject_reason: string;
          status: string;
        }[];
      };
      vendor_trial_submit: {
        Args: {
          p_email: string;
          p_instance_id: string;
          p_institution: string;
          p_ip?: string;
          p_name: string;
        };
        Returns: string;
      };
      vendor_unblock: { Args: { p_value: string }; Returns: undefined };
      venue_dashboard: { Args: { p_venue_id: string }; Returns: Json };
      webhook_claim: { Args: { p_limit?: number }; Returns: Json };
      webhook_dispatch_authorized: { Args: { p_secret: string }; Returns: boolean };
      webhook_record: {
        Args: { p_error: string; p_id: string; p_ms: number; p_status: number };
        Returns: undefined;
      };
      webhook_tick: { Args: Record<PropertyKey, never>; Returns: undefined };
    };
    Enums: {
      analytics_device: 'mobile' | 'tablet' | 'desktop' | 'kiosk';
      analytics_kind:
        | 'visit'
        | 'search'
        | 'location'
        | 'route'
        | 'placement_view'
        | 'placement_click';
      analytics_source: 'direct' | 'origin_qr' | 'info_point' | 'link' | 'embed';
      app_role: 'super_admin' | 'admin' | 'editor' | 'operator' | 'viewer';
      connector_kind: 'elevator' | 'escalator' | 'stairs' | 'building_door';
      display_mode: '2d' | '3d';
      escalator_direction: 'up' | 'down' | 'both';
      event_kind: 'event' | 'promotion';
      event_repeat: 'none' | 'daily' | 'weekly';
      event_status: 'draft' | 'active' | 'ended';
      feature_kind:
        | 'unit'
        | 'corridor'
        | 'wall'
        | 'door'
        | 'elevator'
        | 'escalator'
        | 'stairs'
        | 'exit'
        | 'non_walkable'
        | 'outdoor_area'
        | 'facility'
        | 'landmark'
        | 'model3d';
      field_type: 'text' | 'number' | 'select' | 'opening_hours' | 'image' | 'link';
      floor_plan_format: 'png' | 'jpg' | 'pdf' | 'dwg' | 'dxf';
      instruction_action:
        | 'start'
        | 'straight'
        | 'turn_left'
        | 'turn_right'
        | 'slight_left'
        | 'slight_right'
        | 'landmark'
        | 'elevator_up'
        | 'elevator_down'
        | 'escalator_up'
        | 'escalator_down'
        | 'stairs_up'
        | 'stairs_down'
        | 'exit_building'
        | 'enter_building'
        | 'arrive';
      language_code: 'id' | 'en';
      license_source: 'online' | 'manual' | 'checkin';
      license_status: 'active' | 'grace' | 'expired' | 'revoked';
      location_status: 'active' | 'coming_soon' | 'inactive_temporary' | 'inactive_permanent';
      node_role: 'path' | 'entrance' | 'origin' | 'info_point' | 'connector';
      placement_kind: 'ad' | 'sponsor';
      placement_slot: 'visitor_banner' | 'search_featured' | 'location_featured' | 'infopoint_idle';
      placement_status: 'draft' | 'pending_review' | 'approved' | 'rejected' | 'ended';
      publication_origin: 'publish' | 'rollback';
      unit_status: 'occupied' | 'vacant' | 'renovation';
      venue_type:
        | 'hospital'
        | 'campus'
        | 'office'
        | 'airport_station'
        | 'factory_warehouse'
        | 'shopping_center'
        | 'custom';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      analytics_device: ['mobile', 'tablet', 'desktop', 'kiosk'],
      analytics_kind: ['visit', 'search', 'location', 'route', 'placement_view', 'placement_click'],
      analytics_source: ['direct', 'origin_qr', 'info_point', 'link', 'embed'],
      app_role: ['super_admin', 'admin', 'editor', 'operator', 'viewer'],
      connector_kind: ['elevator', 'escalator', 'stairs', 'building_door'],
      display_mode: ['2d', '3d'],
      escalator_direction: ['up', 'down', 'both'],
      event_kind: ['event', 'promotion'],
      event_repeat: ['none', 'daily', 'weekly'],
      event_status: ['draft', 'active', 'ended'],
      feature_kind: [
        'unit',
        'corridor',
        'wall',
        'door',
        'elevator',
        'escalator',
        'stairs',
        'exit',
        'non_walkable',
        'outdoor_area',
        'facility',
        'landmark',
        'model3d',
      ],
      field_type: ['text', 'number', 'select', 'opening_hours', 'image', 'link'],
      floor_plan_format: ['png', 'jpg', 'pdf', 'dwg', 'dxf'],
      instruction_action: [
        'start',
        'straight',
        'turn_left',
        'turn_right',
        'slight_left',
        'slight_right',
        'landmark',
        'elevator_up',
        'elevator_down',
        'escalator_up',
        'escalator_down',
        'stairs_up',
        'stairs_down',
        'exit_building',
        'enter_building',
        'arrive',
      ],
      language_code: ['id', 'en'],
      license_source: ['online', 'manual', 'checkin'],
      license_status: ['active', 'grace', 'expired', 'revoked'],
      location_status: ['active', 'coming_soon', 'inactive_temporary', 'inactive_permanent'],
      node_role: ['path', 'entrance', 'origin', 'info_point', 'connector'],
      placement_kind: ['ad', 'sponsor'],
      placement_slot: ['visitor_banner', 'search_featured', 'location_featured', 'infopoint_idle'],
      placement_status: ['draft', 'pending_review', 'approved', 'rejected', 'ended'],
      publication_origin: ['publish', 'rollback'],
      unit_status: ['occupied', 'vacant', 'renovation'],
      venue_type: [
        'hospital',
        'campus',
        'office',
        'airport_station',
        'factory_warehouse',
        'shopping_center',
        'custom',
      ],
    },
  },
} as const;
