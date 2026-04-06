export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string | null;
          avatar_url?: string | null;
          role?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      workspaces: {
        Row: {
          id: string;
          name: string;
          slug: string;
          owner_id: string;
          timezone: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          owner_id: string;
          timezone?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          slug?: string;
          timezone?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      workspace_members: {
        Row: {
          workspace_id: string;
          user_id: string;
          role: string;
          created_at: string;
        };
        Insert: {
          workspace_id: string;
          user_id: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          role?: string;
        };
        Relationships: [];
      };
      leads: {
        Row: {
          id: string;
          workspace_id: string;
          company_name: string;
          contact_name: string;
          email: string | null;
          phone: string | null;
          source: string | null;
          status: string;
          score: number;
          estimated_value: number | null;
          pain_points: string[] | null;
          next_step: string | null;
          next_contact_at: string | null;
          services: string[] | null;
          metadata: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          company_name: string;
          contact_name: string;
          email?: string | null;
          phone?: string | null;
          source?: string | null;
          status?: string;
          score?: number;
          estimated_value?: number | null;
          pain_points?: string[] | null;
          next_step?: string | null;
          next_contact_at?: string | null;
          services?: string[] | null;
          metadata?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          company_name?: string;
          contact_name?: string;
          email?: string | null;
          phone?: string | null;
          source?: string | null;
          status?: string;
          score?: number;
          estimated_value?: number | null;
          pain_points?: string[] | null;
          next_step?: string | null;
          next_contact_at?: string | null;
          services?: string[] | null;
          metadata?: Json | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      clients: {
        Row: {
          id: string;
          workspace_id: string;
          name: string;
          primary_contact_name: string | null;
          primary_contact_email: string | null;
          industry: string | null;
          health: string;
          monthly_value: number | null;
          active_projects_count: number;
          summary: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          name: string;
          primary_contact_name?: string | null;
          primary_contact_email?: string | null;
          industry?: string | null;
          health?: string;
          monthly_value?: number | null;
          active_projects_count?: number;
          summary?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          primary_contact_name?: string | null;
          primary_contact_email?: string | null;
          industry?: string | null;
          health?: string;
          monthly_value?: number | null;
          active_projects_count?: number;
          summary?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          workspace_id: string;
          client_id: string | null;
          name: string;
          status: string;
          priority: string;
          progress: number;
          due_date: string | null;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          client_id?: string | null;
          name: string;
          status?: string;
          priority?: string;
          progress?: number;
          due_date?: string | null;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          client_id?: string | null;
          name?: string;
          status?: string;
          priority?: string;
          progress?: number;
          due_date?: string | null;
          description?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      tasks: {
        Row: {
          id: string;
          workspace_id: string;
          project_id: string | null;
          client_id: string | null;
          title: string;
          description: string | null;
          status: string;
          priority: string;
          assignee_id: string | null;
          due_at: string | null;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          project_id?: string | null;
          client_id?: string | null;
          title: string;
          description?: string | null;
          status?: string;
          priority?: string;
          assignee_id?: string | null;
          due_at?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          project_id?: string | null;
          client_id?: string | null;
          title?: string;
          description?: string | null;
          status?: string;
          priority?: string;
          assignee_id?: string | null;
          due_at?: string | null;
          completed_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      content_ideas: {
        Row: {
          id: string;
          workspace_id: string;
          title: string;
          pillar: string | null;
          format: string | null;
          status: string;
          hook: string | null;
          cta: string | null;
          score: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          title: string;
          pillar?: string | null;
          format?: string | null;
          status?: string;
          hook?: string | null;
          cta?: string | null;
          score?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          pillar?: string | null;
          format?: string | null;
          status?: string;
          hook?: string | null;
          cta?: string | null;
          score?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      automation_templates: {
        Row: {
          id: string;
          workspace_id: string;
          title: string;
          category: string | null;
          complexity: string;
          tags: string[] | null;
          apps_used: string[] | null;
          workflow_json: Json | null;
          notes: string | null;
          screenshot_path: string | null;
          favorite: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          title: string;
          category?: string | null;
          complexity?: string;
          tags?: string[] | null;
          apps_used?: string[] | null;
          workflow_json?: Json | null;
          notes?: string | null;
          screenshot_path?: string | null;
          favorite?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          category?: string | null;
          complexity?: string;
          tags?: string[] | null;
          apps_used?: string[] | null;
          workflow_json?: Json | null;
          notes?: string | null;
          screenshot_path?: string | null;
          favorite?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      saas_opportunities: {
        Row: {
          id: string;
          workspace_id: string;
          client_id: string | null;
          title: string;
          audience: string | null;
          stage: string;
          confidence_score: number;
          urgency_score: number;
          problem: string;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          client_id?: string | null;
          title: string;
          audience?: string | null;
          stage?: string;
          confidence_score?: number;
          urgency_score?: number;
          problem: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          client_id?: string | null;
          title?: string;
          audience?: string | null;
          stage?: string;
          confidence_score?: number;
          urgency_score?: number;
          problem?: string;
          notes?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      knowledge_documents: {
        Row: {
          id: string;
          workspace_id: string;
          title: string;
          category: string | null;
          summary: string | null;
          content: string | null;
          tags: string[] | null;
          search_vector: unknown | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          title: string;
          category?: string | null;
          summary?: string | null;
          content?: string | null;
          tags?: string[] | null;
          search_vector?: unknown | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          category?: string | null;
          summary?: string | null;
          content?: string | null;
          tags?: string[] | null;
          search_vector?: unknown | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      daily_focus: {
        Row: {
          id: string;
          workspace_id: string;
          focus_date: string;
          big_three: Json;
          wins: Json;
          blockers: string[] | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          focus_date: string;
          big_three?: Json;
          wins?: Json;
          blockers?: string[] | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          focus_date?: string;
          big_three?: Json;
          wins?: Json;
          blockers?: string[] | null;
          notes?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_workspace_member: {
        Args: { workspace_uuid: string };
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
