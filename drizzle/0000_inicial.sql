CREATE TABLE "pedidos" (
	"id" serial PRIMARY KEY NOT NULL,
	"producto_id" text NOT NULL,
	"cantidad" integer NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cantidad_positiva" CHECK ("pedidos"."cantidad" > 0)
);
--> statement-breakpoint
ALTER TABLE "pedidos" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "productos" (
	"id" text PRIMARY KEY NOT NULL,
	"nombre" text NOT NULL,
	"stock" integer NOT NULL,
	CONSTRAINT "stock_no_negativo" CHECK ("productos"."stock" >= 0)
);
--> statement-breakpoint
ALTER TABLE "productos" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_producto_id_productos_id_fk" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE no action ON UPDATE no action;