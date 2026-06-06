-- CreateEnum
CREATE TYPE "Subscription Type" AS ENUM ('Lemonsqueezy', 'Stripe');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('Active', 'Paused', 'Cancelled', 'Expired');

-- CreateTable
CREATE TABLE "contact_form" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,

    CONSTRAINT "contact_form_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_settings" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "project_name" TEXT NOT NULL,
    "site_logo" TEXT,
    "meta_description " TEXT,
    "company_name" TEXT,
    "area" TEXT,
    "level" TEXT,
    "google_analytics_code" TEXT,
    "analytics_code" TEXT,
    "subscription_type" "Subscription Type" NOT NULL DEFAULT 'Lemonsqueezy',
    "slug" TEXT,

    CONSTRAINT "admin_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "companies" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" TEXT,
    "name" TEXT,

    CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_lemonsqueezy_membership" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "lemon_customer_id" TEXT,
    "lemon_product_id" TEXT,
    "lemon_variant_id" TEXT,
    "lemon_invoice" TEXT,
    "subscription_id" TEXT,
    "status" "Status" DEFAULT 'Active',
    "plan_name" TEXT NOT NULL,

    CONSTRAINT "dbtool_lemonsqueezy_membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_project" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "details" TEXT,
    "teamId" INTEGER,
    "userId" INTEGER NOT NULL,
    "tables" JSONB[],
    "slug" TEXT NOT NULL,
    "is_public" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "dbtool_project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_stripe_membership" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "stripe_customer_id" TEXT,
    "stripe_product_id" TEXT,
    "stripe_subscription_id" TEXT,
    "stripe_invoice_id" TEXT,
    "stripe_price_id" TEXT,
    "valid_till" TEXT,
    "name" TEXT,
    "recurring_type" TEXT,

    CONSTRAINT "dbtool_stripe_membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_team" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "userId" INTEGER,
    "slug" TEXT NOT NULL,

    CONSTRAINT "dbtool_team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_team_users" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER,
    "teamId" INTEGER NOT NULL,
    "access_type" TEXT,

    CONSTRAINT "dbtool_team_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_user" (
    "id" SERIAL NOT NULL,
    "supabase_uid" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "stripe_customer_id" TEXT,
    "avatar_url" TEXT,
    "role" TEXT NOT NULL DEFAULT 'user',
    "level" TEXT NOT NULL DEFAULT 'level_1',
    "current_plan_stripe" TEXT,
    "plan_valid_till" TEXT,
    "appearance" TEXT NOT NULL DEFAULT 'light',
    "cookies_banner" SMALLINT NOT NULL DEFAULT 1,
    "faq_page" SMALLINT NOT NULL DEFAULT 1,
    "pricing_page" SMALLINT NOT NULL DEFAULT 1,
    "team_functionality" SMALLINT NOT NULL DEFAULT 1,
    "magic_link" SMALLINT NOT NULL DEFAULT 1,
    "change_user_email" SMALLINT NOT NULL DEFAULT 1,
    "blog" SMALLINT NOT NULL DEFAULT 1,
    "dark_mode" SMALLINT NOT NULL DEFAULT 1,
    "documentation" SMALLINT NOT NULL DEFAULT 1,
    "roadmap" SMALLINT NOT NULL DEFAULT 1,
    "first_name" TEXT,
    "last_name" TEXT,
    "lemon_customer_id" TEXT,
    "current_plan_lemon" TEXT,

    CONSTRAINT "dbtool_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "f_feedbacks" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "f_project_id" INTEGER,
    "feedback" JSONB,

    CONSTRAINT "f_feedbacks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "f_projects" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT,
    "details" TEXT,
    "f_users_id" INTEGER,

    CONSTRAINT "f_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "f_users" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "supabase_uid" UUID NOT NULL,
    "email" TEXT,
    "first_name" TEXT,
    "last_name" TEXT,
    "stripe_customer_id" TEXT,
    "avatar_url" TEXT,

    CONSTRAINT "f_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gpt_auth" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" TEXT,
    "gptValue" UUID,
    "user_name" TEXT DEFAULT 'null',
    "membership" TEXT DEFAULT 'free',
    "country" TEXT,
    "exp_date" TEXT DEFAULT 'free',
    "code" BIGINT,
    "verified" BOOLEAN DEFAULT false,
    "device" TEXT,
    "gender" TEXT,
    "age" BIGINT,
    "count" BIGINT DEFAULT 0,

    CONSTRAINT "gpt_auth_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gpt_users" (
    "id" BIGSERIAL NOT NULL,
    "name" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" TEXT,

    CONSTRAINT "gpt_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gpt_values" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT DEFAULT '',
    "url" TEXT DEFAULT '',
    "user_uuid" UUID,
    "key" UUID,
    "external_modal" BOOLEAN DEFAULT true,
    "form_fields" TEXT,

    CONSTRAINT "gpt_values_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nextBK_TeamUsers" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6),
    "teamId" BIGINT,
    "team" BIGINT,
    "userID" UUID,
    "role" TEXT DEFAULT 'can_view',
    "user" BIGINT,

    CONSTRAINT "nextBK_TeamUsers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nextBK_products" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT,
    "product_id" TEXT,

    CONSTRAINT "nextBK_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nextBK_stripe" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "stripe_customer_id" TEXT,
    "stripe_product_id" TEXT,
    "stripe_subscription_id" TEXT,
    "name" TEXT,
    "stripe_invoice_id" TEXT,
    "valid_till" TEXT,
    "userID" UUID,

    CONSTRAINT "nextBK_stripe_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nextBK_team" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT,
    "type" TEXT,
    "userID" UUID,

    CONSTRAINT "nextBK_team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nextBk_users" (
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "age" BIGINT,
    "api_key" TEXT,
    "gpt_version" TEXT,
    "date_of_birth" DATE,
    "language" TEXT,
    "display_mode" TEXT DEFAULT 'white',
    "displays" TEXT,
    "file_path" TEXT,
    "theme" TEXT,
    "stripe_customer_id" TEXT,
    "current_plan" TEXT,
    "plan_valid_till" TEXT,
    "supabase_uid" UUID NOT NULL,
    "id" BIGSERIAL NOT NULL,
    "cookies_banner" BOOLEAN,
    "faq_page" BOOLEAN,
    "pricing_page" BOOLEAN,
    "magic_link" BOOLEAN,
    "dark_mode" BOOLEAN,
    "blog" BOOLEAN,
    "documentation" BOOLEAN,
    "roadmap" BOOLEAN,

    CONSTRAINT "nextBk_users_duplicate_pkey" PRIMARY KEY ("supabase_uid")
);

-- CreateTable
CREATE TABLE "nextsBK_projects" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "project_status" TEXT DEFAULT 'Pending',
    "description" TEXT,
    "user" UUID,
    "owner_id" UUID,

    CONSTRAINT "nextsBK_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plans" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "product_id" INTEGER,
    "name" TEXT,
    "projects_allowed" BOOLEAN,

    CONSTRAINT "plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT,
    "type" TEXT,
    "description" TEXT,
    "allows_teams" BOOLEAN DEFAULT false,
    "is_free" BOOLEAN DEFAULT false,
    "free_tier_available" BOOLEAN DEFAULT false,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_projects" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "details" TEXT,
    "teamId" INTEGER,
    "userId" INTEGER NOT NULL,
    "tables" JSONB[],
    "slug" TEXT NOT NULL,
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "global_blocks" JSONB[],

    CONSTRAINT "sitemap_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_stripe_membership" (
    "id" SERIAL NOT NULL,
    "sitemap_users_id" INTEGER NOT NULL,
    "stripe_customer_id" TEXT,
    "stripe_product_id" TEXT,
    "stripe_subscription_id" TEXT,
    "stripe_invoice_id" TEXT,
    "stripe_price_id" TEXT,
    "valid_till" TEXT,
    "name" TEXT,
    "recurring_type" TEXT,

    CONSTRAINT "membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_team" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "userId" INTEGER,
    "slug" TEXT NOT NULL,

    CONSTRAINT "sitemap_team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_team_users" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" INTEGER,
    "teamId" INTEGER NOT NULL,
    "access_type" TEXT,

    CONSTRAINT "sitemap_team_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_users" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "avatar_url" TEXT,
    "email" TEXT,
    "first_name" TEXT,
    "last_name" TEXT,
    "stripe_customer_id" TEXT,
    "supabase_uid" UUID NOT NULL,
    "plan_valid_till" TEXT,
    "appearance" TEXT NOT NULL DEFAULT 'light',
    "current_plan_lemon" TEXT,
    "current_plan_stripe" TEXT,
    "lemon_customer_id" TEXT,

    CONSTRAINT "sitemap_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nextBK_Invited" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" TEXT,
    "teamID" BIGINT,
    "invitedBy" UUID,

    CONSTRAINT "nextBK_Invited_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_lemonsqueezy_membership" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "lemon_customer_id" TEXT,
    "lemon_product_id" TEXT,
    "lemon_variant_id" TEXT,
    "lemon_invoice" TEXT,
    "subscription_id" TEXT,
    "plan_name" TEXT NOT NULL,
    "status" "Status" DEFAULT 'Active',

    CONSTRAINT "sitemap_lemonsqueezy_membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbtool_ai_token_history" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" INTEGER,
    "token" INTEGER,
    "month" TEXT,

    CONSTRAINT "dbtool_ai_token_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "imagecrop_configs" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" UUID,
    "config_name" TEXT,
    "resize_images" BOOLEAN DEFAULT true,
    "format" TEXT,
    "output" TEXT,
    "height" BIGINT,
    "width" BIGINT,
    "generate_captions" BOOLEAN DEFAULT true,
    "captions_style" TEXT,
    "captions_length" BIGINT,
    "captions_tone" TEXT,
    "keywords" TEXT,
    "rename_pattern" TEXT,

    CONSTRAINT "imagecrop_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "imagecrop_plans" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "plan_credit" BIGINT,
    "plan_name" TEXT DEFAULT 'free',
    "description" TEXT,
    "resize" BIGINT,
    "caption" BIGINT,
    "charge" INTEGER,

    CONSTRAINT "imagecrop_plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "imagecrop_trnx_history" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "supabase_id" UUID,
    "status" "Status" DEFAULT 'Active',
    "trnx_id" VARCHAR,

    CONSTRAINT "imagecrop_trnx_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "imagecrop_unauth" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "imagecrop_unauth_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "imagecrop_user" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "supabase_id" UUID,
    "numberImage" BIGINT DEFAULT 0,
    "usedCredit" BIGINT DEFAULT 10,
    "planId" BIGINT DEFAULT 1,
    "plans_expire_date" DATE,
    "last_monthly_update_date" DATE,
    "last_expire_update" DATE,
    "resize" BIGINT,
    "caption" BIGINT,

    CONSTRAINT "imagecrop_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_lemonsqueezy_membership" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "lemon_customer_id" TEXT,
    "lemon_product_id" TEXT,
    "lemon_variant_id" TEXT,
    "lemon_invoice" TEXT,
    "subscription_id" TEXT,
    "status" "Status" DEFAULT 'Active',
    "plan_name" TEXT NOT NULL,

    CONSTRAINT "json_lemonsqueezy_membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_project" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "details" TEXT,
    "teamId" INTEGER,
    "userId" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "tables" JSONB,

    CONSTRAINT "json_project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_stripe_membership" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "stripe_customer_id" TEXT,
    "stripe_product_id" TEXT,
    "stripe_subscription_id" TEXT,
    "stripe_invoice_id" TEXT,
    "stripe_price_id" TEXT,
    "valid_till" TEXT,
    "name" TEXT,
    "recurring_type" TEXT,

    CONSTRAINT "json_stripe_membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_team" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "userId" INTEGER,
    "slug" TEXT NOT NULL,

    CONSTRAINT "json_team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_team_users" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER,
    "teamId" INTEGER NOT NULL,
    "access_type" TEXT,

    CONSTRAINT "json_team_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_user" (
    "id" SERIAL NOT NULL,
    "supabase_uid" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "stripe_customer_id" TEXT,
    "avatar_url" TEXT,
    "role" TEXT NOT NULL DEFAULT 'user',
    "level" TEXT NOT NULL DEFAULT 'level_1',
    "current_plan_stripe" TEXT,
    "plan_valid_till" TEXT,
    "appearance" TEXT NOT NULL DEFAULT 'light',
    "cookies_banner" SMALLINT NOT NULL DEFAULT 1,
    "faq_page" SMALLINT NOT NULL DEFAULT 1,
    "pricing_page" SMALLINT NOT NULL DEFAULT 1,
    "team_functionality" SMALLINT NOT NULL DEFAULT 1,
    "magic_link" SMALLINT NOT NULL DEFAULT 1,
    "change_user_email" SMALLINT NOT NULL DEFAULT 1,
    "blog" SMALLINT NOT NULL DEFAULT 1,
    "dark_mode" SMALLINT NOT NULL DEFAULT 1,
    "documentation" SMALLINT NOT NULL DEFAULT 1,
    "roadmap" SMALLINT NOT NULL DEFAULT 1,
    "first_name" TEXT,
    "last_name" TEXT,
    "lemon_customer_id" TEXT,
    "current_plan_lemon" TEXT,

    CONSTRAINT "json_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "magic_domain" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "active" BOOLEAN,
    "title" TEXT,
    "url" TEXT,

    CONSTRAINT "magic_domain_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "magic_jsons" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "json" JSON,
    "updatedAT" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "magic_jsons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "magic_projectKeys" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "key_name" TEXT,
    "active" BOOLEAN DEFAULT false,
    "api_key" TEXT,

    CONSTRAINT "magic_projectKeys_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "magic_projects" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "projectName" TEXT NOT NULL,
    "domains" BIGINT,
    "projectKeys" BIGINT,
    "active" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "project_type" TEXT,
    "project_json" BIGINT,
    "connected" BOOLEAN DEFAULT false,

    CONSTRAINT "magic_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sitemap_ai_token_history" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" INTEGER,
    "token" INTEGER,
    "month" TEXT,

    CONSTRAINT "sitemap_ai_token_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "json_ai_token_history" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" INTEGER,
    "token" INTEGER,
    "month" TEXT,

    CONSTRAINT "json_ai_token_history_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_settings_project_name_key" ON "admin_settings"("project_name");

-- CreateIndex
CREATE UNIQUE INDEX "admin_settings_slug_key" ON "admin_settings"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "dbtool_lemonsqueezy_membership_subscription_id_key" ON "dbtool_lemonsqueezy_membership"("subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "dbtool_project_slug_key" ON "dbtool_project"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "dbtool_stripe_membership_stripe_subscription_id_key" ON "dbtool_stripe_membership"("stripe_subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "dbtool_user_supabase_uid_key" ON "dbtool_user"("supabase_uid");

-- CreateIndex
CREATE UNIQUE INDEX "dbtool_user_email_key" ON "dbtool_user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "dbtool_user_current_plan_key" ON "dbtool_user"("current_plan_stripe");

-- CreateIndex
CREATE UNIQUE INDEX "nextBk_users_duplicate_supabase_uid_key" ON "nextBk_users"("supabase_uid");

-- CreateIndex
CREATE UNIQUE INDEX "nextBk_users_duplicate_id_key" ON "nextBk_users"("id");

-- CreateIndex
CREATE UNIQUE INDEX "sitemap_projects_slug_key" ON "sitemap_projects"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "sitemap_stripe_membership_stripe_subscription_id_key" ON "sitemap_stripe_membership"("stripe_subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "sitemap_users_email_key" ON "sitemap_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "sitemap_users_current_plan_lemon_key" ON "sitemap_users"("current_plan_lemon");

-- CreateIndex
CREATE UNIQUE INDEX "sitemap_users_current_plan_stripe_key" ON "sitemap_users"("current_plan_stripe");

-- CreateIndex
CREATE UNIQUE INDEX "sitemap_lemonsqueezy_membership_subscription_id_key" ON "sitemap_lemonsqueezy_membership"("subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "json_lemonsqueezy_membership_subscription_id_key" ON "json_lemonsqueezy_membership"("subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "json_project_slug_key" ON "json_project"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "json_stripe_membership_stripe_subscription_id_key" ON "json_stripe_membership"("stripe_subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "json_user_supabase_uid_key" ON "json_user"("supabase_uid");

-- CreateIndex
CREATE UNIQUE INDEX "json_user_email_key" ON "json_user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_user_current_plan_key" ON "json_user"("current_plan_stripe");

-- AddForeignKey
ALTER TABLE "dbtool_lemonsqueezy_membership" ADD CONSTRAINT "public_dbtool_lemonsqueezy_membership_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "dbtool_user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "dbtool_project" ADD CONSTRAINT "dbtool_project_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "dbtool_team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dbtool_project" ADD CONSTRAINT "public_dbtool_project_userId_fkey" FOREIGN KEY ("userId") REFERENCES "dbtool_user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dbtool_stripe_membership" ADD CONSTRAINT "dbtool_stripe_membership_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "dbtool_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dbtool_team" ADD CONSTRAINT "dbtool_team_userId_fkey" FOREIGN KEY ("userId") REFERENCES "dbtool_user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "dbtool_team_users" ADD CONSTRAINT "dbtool_team_users_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "dbtool_team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dbtool_team_users" ADD CONSTRAINT "dbtool_team_users_userId_fkey" FOREIGN KEY ("userId") REFERENCES "dbtool_user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dbtool_user" ADD CONSTRAINT "dbtool_user_current_plan_fkey" FOREIGN KEY ("current_plan_stripe") REFERENCES "dbtool_stripe_membership"("stripe_subscription_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dbtool_user" ADD CONSTRAINT "public_dbtool_user_current_plan_lemon_fkey" FOREIGN KEY ("current_plan_lemon") REFERENCES "dbtool_lemonsqueezy_membership"("subscription_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "f_feedbacks" ADD CONSTRAINT "f_feedbacks_f_project_id_fkey" FOREIGN KEY ("f_project_id") REFERENCES "f_projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "f_projects" ADD CONSTRAINT "f_projects_f_users_id_fkey" FOREIGN KEY ("f_users_id") REFERENCES "f_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "nextBK_TeamUsers" ADD CONSTRAINT "nextBK_TeamUsers_team_fkey" FOREIGN KEY ("team") REFERENCES "nextBK_team"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "nextBK_TeamUsers" ADD CONSTRAINT "nextBK_TeamUsers_userID_fkey" FOREIGN KEY ("userID") REFERENCES "nextBk_users"("supabase_uid") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "nextBK_stripe" ADD CONSTRAINT "nextBK_stripe_userID_fkey" FOREIGN KEY ("userID") REFERENCES "nextBk_users"("supabase_uid") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "nextBK_team" ADD CONSTRAINT "nextBK_team_userID_fkey" FOREIGN KEY ("userID") REFERENCES "nextBk_users"("supabase_uid") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "nextsBK_projects" ADD CONSTRAINT "nextsBK_projects_user_fkey" FOREIGN KEY ("user") REFERENCES "nextBk_users"("supabase_uid") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "plans" ADD CONSTRAINT "plans_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sitemap_projects" ADD CONSTRAINT "sitemap_projects_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "sitemap_team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sitemap_projects" ADD CONSTRAINT "sitemap_projects_userId_fkey" FOREIGN KEY ("userId") REFERENCES "sitemap_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sitemap_stripe_membership" ADD CONSTRAINT "sitemap_stripe_membership_sitemap_users_id_fkey" FOREIGN KEY ("sitemap_users_id") REFERENCES "sitemap_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sitemap_team" ADD CONSTRAINT "sitemap_team_userId_fkey" FOREIGN KEY ("userId") REFERENCES "sitemap_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sitemap_team_users" ADD CONSTRAINT "sitemap_team_users_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "sitemap_team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sitemap_team_users" ADD CONSTRAINT "sitemap_team_users_userId_fkey" FOREIGN KEY ("userId") REFERENCES "sitemap_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "nextBK_Invited" ADD CONSTRAINT "public_nextBK_Invited_invitedBy_fkey" FOREIGN KEY ("invitedBy") REFERENCES "nextBk_users"("supabase_uid") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "nextBK_Invited" ADD CONSTRAINT "public_nextBK_Invited_teamID_fkey" FOREIGN KEY ("teamID") REFERENCES "nextBK_team"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sitemap_lemonsqueezy_membership" ADD CONSTRAINT "sitemap_lemonsqueezy_membership_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "sitemap_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "dbtool_ai_token_history" ADD CONSTRAINT "public_dbtool_ai_token_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "dbtool_user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "imagecrop_user" ADD CONSTRAINT "imagecrop_user_planId_fkey" FOREIGN KEY ("planId") REFERENCES "imagecrop_plans"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "json_lemonsqueezy_membership" ADD CONSTRAINT "public_json_lemonsqueezy_membership_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "json_user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "json_project" ADD CONSTRAINT "json_project_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "json_team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_project" ADD CONSTRAINT "public_json_project_userId_fkey" FOREIGN KEY ("userId") REFERENCES "json_user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_stripe_membership" ADD CONSTRAINT "json_stripe_membership_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "json_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_team" ADD CONSTRAINT "json_team_userId_fkey" FOREIGN KEY ("userId") REFERENCES "json_user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "json_team_users" ADD CONSTRAINT "json_team_users_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "json_team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_team_users" ADD CONSTRAINT "json_team_users_userId_fkey" FOREIGN KEY ("userId") REFERENCES "json_user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_user" ADD CONSTRAINT "json_user_current_plan_fkey" FOREIGN KEY ("current_plan_stripe") REFERENCES "json_stripe_membership"("stripe_subscription_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_user" ADD CONSTRAINT "public_json_user_current_plan_lemon_fkey" FOREIGN KEY ("current_plan_lemon") REFERENCES "json_lemonsqueezy_membership"("subscription_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "magic_projects" ADD CONSTRAINT "magic_projects_domains_fkey" FOREIGN KEY ("domains") REFERENCES "magic_domain"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "magic_projects" ADD CONSTRAINT "magic_projects_projectKeys_fkey" FOREIGN KEY ("projectKeys") REFERENCES "magic_projectKeys"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "magic_projects" ADD CONSTRAINT "magic_projects_project_json_fkey" FOREIGN KEY ("project_json") REFERENCES "magic_jsons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sitemap_ai_token_history" ADD CONSTRAINT "public_sitemap_ai_token_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "sitemap_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "json_ai_token_history" ADD CONSTRAINT "public_json_ai_token_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "json_user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
