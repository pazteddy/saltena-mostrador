ALTER TABLE "pedidos" ADD COLUMN "estado" text DEFAULT 'activo' NOT NULL;--> statement-breakpoint
ALTER TABLE "pedidos" ADD COLUMN "cancelado_en" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "pedidos" ADD CONSTRAINT "estado_valido" CHECK ("pedidos"."estado" in ('activo', 'cancelado'));