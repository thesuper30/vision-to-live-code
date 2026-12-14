export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          created_at: string
          details: string | null
          id: string
          performed_by: string
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: string | null
          id?: string
          performed_by: string
          target_user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: string | null
          id?: string
          performed_by?: string
          target_user_id?: string | null
        }
        Relationships: []
      }
      courses: {
        Row: {
          batch_end_date: string
          batch_start_date: string
          created_at: string | null
          description: string | null
          early_bird_price: number | null
          id: string
          is_active: boolean | null
          is_archived: boolean | null
          location: string
          poster_url: string | null
          price: number | null
          program: string | null
          spots_left: number | null
          title: string
          total_spots: number | null
        }
        ComputedFields: never
        Insert: {
          batch_end_date: string
          batch_start_date: string
          created_at?: string | null
          description?: string | null
          early_bird_price?: number | null
          id?: string
          is_active?: boolean | null
          is_archived?: boolean | null
          location: string
          poster_url?: string | null
          price?: number | null
          program?: string | null
          spots_left?: number | null
          title: string
          total_spots?: number | null
        }
        Update: {
          batch_end_date?: string
          batch_start_date?: string
          created_at?: string | null
          description?: string | null
          early_bird_price?: number | null
          id?: string
          is_active?: boolean | null
          is_archived?: boolean | null
          location?: string
          poster_url?: string | null
          price?: number | null
          program?: string | null
          spots_left?: number | null
          title?: string
          total_spots?: number | null
        }
        Relationships: []
      }
      emergency_contacts: {
        Row: {
          created_at: string | null
          full_name: string
          id: string
          phone: string
          registration_id: string
          relationship: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          full_name: string
          id?: string
          phone: string
          registration_id: string
          relationship: string
        }
        Update: {
          created_at?: string | null
          full_name?: string
          id?: string
          phone?: string
          registration_id?: string
          relationship?: string
        }
        Relationships: [
          {
            foreignKeyName: "emergency_contacts_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string | null
          description: string | null
          early_bird_price: number | null
          end_date: string
          id: string
          is_active: boolean | null
          is_archived: boolean
          location: string
          poster_url: string | null
          price: number | null
          program: string | null
          spots_left: number | null
          start_date: string
          title: string
          total_spots: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          early_bird_price?: number | null
          end_date: string
          id?: string
          is_active?: boolean | null
          is_archived?: boolean
          location: string
          poster_url?: string | null
          price?: number | null
          program?: string | null
          spots_left?: number | null
          start_date: string
          title: string
          total_spots?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          early_bird_price?: number | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          is_archived?: boolean
          location?: string
          poster_url?: string | null
          price?: number | null
          program?: string | null
          spots_left?: number | null
          start_date?: string
          title?: string
          total_spots?: number | null
        }
        Relationships: []
      }
      login_history: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          id: string
          ip_address: string | null
          region: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          region?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          region?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      media_enquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          organization: string | null
          phone: string | null
          preferred_trainer: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          organization?: string | null
          phone?: string | null
          preferred_trainer?: string | null
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          organization?: string | null
          phone?: string | null
          preferred_trainer?: string | null
          subject?: string
        }
        Relationships: []
      }
      motorbikes: {
        Row: {
          brand: string
          created_at: string | null
          id: string
          is_default: boolean | null
          model: string
          registration_id: string
        }
        ComputedFields: never
        Insert: {
          brand: string
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          model: string
          registration_id: string
        }
        Update: {
          brand?: string
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          model?: string
          registration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "motorbikes_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          is_active: boolean
          last_sign_in_at: string | null
          phone: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean
          last_sign_in_at?: string | null
          phone?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean
          last_sign_in_at?: string | null
          phone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      registrations: {
        Row: {
          amount_paid: number | null
          approval_status: string | null
          basic_support: boolean | null
          blood_group: string
          capture_form: string | null
          city: string
          created_at: string | null
          data_analysis: boolean | null
          dedicated_pits: boolean | null
          dob: string
          email: string
          event_id: string
          final_url: string | null
          first_url: string | null
          food_preference: string
          fuel_supply: boolean | null
          full_leather_suit: boolean | null
          full_name: string
          gloves: boolean | null
          gp_group: string | null
          helmet: boolean | null
          id: string
          ip_address: string | null
          lead_city: string | null
          lead_country: string | null
          lead_state: string | null
          motorcycle_support: boolean | null
          motorcycle_transport: boolean | null
          notes: string | null
          one_to_one_training: boolean | null
          payment_date: string | null
          payment_id: string | null
          payment_method: string | null
          payment_status: string | null
          phone: string
          pincode: string
          racing_boots: boolean | null
          razorpay_order_id: string | null
          safety_gears: boolean | null
          session_type: string
          source_url: string | null
          suspension_setup: boolean | null
          total_price: number
          training_level: string | null
          tshirt_size: string
          user_id: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          video_photography: boolean | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          approval_status?: string | null
          basic_support?: boolean | null
          blood_group: string
          capture_form?: string | null
          city: string
          created_at?: string | null
          data_analysis?: boolean | null
          dedicated_pits?: boolean | null
          dob: string
          email: string
          event_id: string
          final_url?: string | null
          first_url?: string | null
          food_preference: string
          fuel_supply?: boolean | null
          full_leather_suit?: boolean | null
          full_name: string
          gloves?: boolean | null
          gp_group?: string | null
          helmet?: boolean | null
          id?: string
          ip_address?: string | null
          lead_city?: string | null
          lead_country?: string | null
          lead_state?: string | null
          motorcycle_support?: boolean | null
          motorcycle_transport?: boolean | null
          notes?: string | null
          one_to_one_training?: boolean | null
          payment_date?: string | null
          payment_id?: string | null
          payment_method?: string | null
          payment_status?: string | null
          phone: string
          pincode: string
          racing_boots?: boolean | null
          razorpay_order_id?: string | null
          safety_gears?: boolean | null
          session_type: string
          source_url?: string | null
          suspension_setup?: boolean | null
          total_price?: number
          training_level?: string | null
          tshirt_size: string
          user_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          video_photography?: boolean | null
        }
        Update: {
          amount_paid?: number | null
          approval_status?: string | null
          basic_support?: boolean | null
          blood_group?: string
          capture_form?: string | null
          city?: string
          created_at?: string | null
          data_analysis?: boolean | null
          dedicated_pits?: boolean | null
          dob?: string
          email?: string
          event_id?: string
          final_url?: string | null
          first_url?: string | null
          food_preference?: string
          fuel_supply?: boolean | null
          full_leather_suit?: boolean | null
          full_name?: string
          gloves?: boolean | null
          gp_group?: string | null
          helmet?: boolean | null
          id?: string
          ip_address?: string | null
          lead_city?: string | null
          lead_country?: string | null
          lead_state?: string | null
          motorcycle_support?: boolean | null
          motorcycle_transport?: boolean | null
          notes?: string | null
          one_to_one_training?: boolean | null
          payment_date?: string | null
          payment_id?: string | null
          payment_method?: string | null
          payment_status?: string | null
          phone?: string
          pincode?: string
          racing_boots?: boolean | null
          razorpay_order_id?: string | null
          safety_gears?: boolean | null
          session_type?: string
          source_url?: string | null
          suspension_setup?: boolean | null
          total_price?: number
          training_level?: string | null
          tshirt_size?: string
          user_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          video_photography?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "employee" | "client"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "employee", "client"],
    },
  },
} as const
