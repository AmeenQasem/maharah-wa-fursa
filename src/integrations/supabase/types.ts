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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      candidate_skills: {
        Row: {
          assessment_id: string | null
          canonical_name: string
          category: string
          created_at: string
          evidence: string
          id: string
          level: string
          name: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          canonical_name: string
          category: string
          created_at?: string
          evidence: string
          id?: string
          level?: string
          name: string
          source: string
          user_id?: string
        }
        Update: {
          assessment_id?: string | null
          canonical_name?: string
          category?: string
          created_at?: string
          evidence?: string
          id?: string
          level?: string
          name?: string
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_skills_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "skill_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_tasks: {
        Row: {
          canonical_skill: string
          id: string
          objective: string
          priority: number
          reason: string
          run_id: string | null
          skill: string
          status: string
          task: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canonical_skill: string
          id?: string
          objective: string
          priority: number
          reason: string
          run_id?: string | null
          skill: string
          status?: string
          task: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          canonical_skill?: string
          id?: string
          objective?: string
          priority?: number
          reason?: string
          run_id?: string | null
          skill?: string
          status?: string
          task?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_tasks_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "matching_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      matching_runs: {
        Row: {
          created_at: string
          dataset_id: string
          id: string
          method: string
          provider: string
          results: NonNullable<Json>
          skills_snapshot: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dataset_id: string
          id?: string
          method: string
          provider: string
          results: NonNullable<Json>
          skills_snapshot: NonNullable<Json>
          user_id?: string
        }
        Update: {
          created_at?: string
          dataset_id?: string
          id?: string
          method?: string
          provider?: string
          results?: NonNullable<Json>
          skills_snapshot?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "matching_runs_dataset_id_fkey"
            columns: ["dataset_id"]
            isOneToOne: false
            referencedRelation: "opportunity_datasets"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunities: {
        Row: {
          dataset_id: string
          description: string
          employment_type: string
          experience_requirements: string
          external_id: string
          id: string
          preferred_skills: NonNullable<Json>
          required_skills: NonNullable<Json>
          sector: string
          title: string
        }
        ComputedFields: never
        Insert: {
          dataset_id: string
          description: string
          employment_type: string
          experience_requirements: string
          external_id: string
          id?: string
          preferred_skills?: NonNullable<Json>
          required_skills?: NonNullable<Json>
          sector: string
          title: string
        }
        Update: {
          dataset_id?: string
          description?: string
          employment_type?: string
          experience_requirements?: string
          external_id?: string
          id?: string
          preferred_skills?: NonNullable<Json>
          required_skills?: NonNullable<Json>
          sector?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_dataset_id_fkey"
            columns: ["dataset_id"]
            isOneToOne: false
            referencedRelation: "opportunity_datasets"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_datasets: {
        Row: {
          created_at: string
          created_by: string
          id: string
          is_active: boolean
          is_demonstration: boolean
          name: string
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          is_demonstration?: boolean
          name: string
          source: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          is_demonstration?: boolean
          name?: string
          source?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          locale: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          locale?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          locale?: string
          updated_at?: string
        }
        Relationships: []
      }
      skill_assessments: {
        Row: {
          created_at: string
          cv_text: string | null
          extraction_model: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cv_text?: string | null
          extraction_model?: string | null
          id?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          cv_text?: string | null
          extraction_model?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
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
      choose_initial_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"] }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      import_opportunity_dataset: {
        Args: { _demo: boolean; _name: string; _rows: Json; _source: string }
        Returns: string
      }
      replace_my_skills: {
        Args: { _assessment_id: string; _skills: Json }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "job_seeker" | "employer" | "admin"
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
      app_role: ["job_seeker", "employer", "admin"],
    },
  },
} as const
