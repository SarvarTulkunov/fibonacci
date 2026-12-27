CREATE SCHEMA "fibonacci";
--> statement-breakpoint
CREATE TABLE "fibonacci"."exercise_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"learner_id" uuid NOT NULL,
	"exercise_id" text NOT NULL,
	"version" integer NOT NULL,
	"response" text,
	"correct" boolean NOT NULL,
	"hint" boolean NOT NULL,
	"revealed" boolean NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."learner_badges" (
	"learner_id" uuid NOT NULL,
	"badge_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "learner_badges_learner_id_badge_id_pk" PRIMARY KEY("learner_id","badge_id")
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."progress_backups" (
	"learner_id" uuid PRIMARY KEY NOT NULL,
	"entries" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."badges" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"icon" text NOT NULL,
	"rule" jsonb NOT NULL,
	"active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."courses" (
	"id" text PRIMARY KEY NOT NULL,
	"subject_id" text NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."exercises" (
	"id" text PRIMARY KEY NOT NULL,
	"skill" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."practice_set_items" (
	"set_id" text NOT NULL,
	"exercise_id" text NOT NULL,
	"version" integer NOT NULL,
	"position" integer NOT NULL,
	CONSTRAINT "practice_set_items_set_id_exercise_id_pk" PRIMARY KEY("set_id","exercise_id"),
	CONSTRAINT "practice_set_items_set_id_position_unique" UNIQUE("set_id","position")
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."learners" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auth_id" uuid,
	"guest_hash" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "learners_auth_id_unique" UNIQUE("auth_id"),
	CONSTRAINT "learners_guest_hash_unique" UNIQUE("guest_hash"),
	CONSTRAINT "one_identity" CHECK (num_nonnulls("fibonacci"."learners"."auth_id","fibonacci"."learners"."guest_hash")=1)
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."lesson_versions" (
	"lesson_id" text NOT NULL,
	"version" integer NOT NULL,
	"content" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lesson_versions_lesson_id_version_pk" PRIMARY KEY("lesson_id","version")
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."lessons" (
	"id" text PRIMARY KEY NOT NULL,
	"topic_id" text NOT NULL,
	"position" integer NOT NULL,
	"version" integer NOT NULL,
	"published" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."modules" (
	"id" text PRIMARY KEY NOT NULL,
	"course_id" text NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."progress" (
	"learner_id" uuid NOT NULL,
	"topic_id" text NOT NULL,
	"mode" text NOT NULL,
	"payload" jsonb NOT NULL,
	"revision" integer DEFAULT 1 NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "progress_learner_id_topic_id_mode_pk" PRIMARY KEY("learner_id","topic_id","mode"),
	CONSTRAINT "known_mode" CHECK ("fibonacci"."progress"."mode" in ('mavzu','dars','mashq'))
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."practice_sets" (
	"id" text PRIMARY KEY NOT NULL,
	"topic_id" text NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."subjects" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."topics" (
	"id" text PRIMARY KEY NOT NULL,
	"module_id" text NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL,
	"question" text NOT NULL,
	"needs" text NOT NULL,
	"experiment" text,
	"published" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fibonacci"."exercise_versions" (
	"exercise_id" text NOT NULL,
	"version" integer NOT NULL,
	"content" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "exercise_versions_exercise_id_version_pk" PRIMARY KEY("exercise_id","version")
);
--> statement-breakpoint
ALTER TABLE "fibonacci"."exercise_attempts" ADD CONSTRAINT "exercise_attempts_learner_id_learners_id_fk" FOREIGN KEY ("learner_id") REFERENCES "fibonacci"."learners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."exercise_attempts" ADD CONSTRAINT "exercise_attempts_exercise_id_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "fibonacci"."exercises"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."exercise_attempts" ADD CONSTRAINT "exercise_attempts_exercise_id_version_exercise_versions_exercise_id_version_fk" FOREIGN KEY ("exercise_id","version") REFERENCES "fibonacci"."exercise_versions"("exercise_id","version") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."learner_badges" ADD CONSTRAINT "learner_badges_learner_id_learners_id_fk" FOREIGN KEY ("learner_id") REFERENCES "fibonacci"."learners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."learner_badges" ADD CONSTRAINT "learner_badges_badge_id_badges_id_fk" FOREIGN KEY ("badge_id") REFERENCES "fibonacci"."badges"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."progress_backups" ADD CONSTRAINT "progress_backups_learner_id_learners_id_fk" FOREIGN KEY ("learner_id") REFERENCES "fibonacci"."learners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."courses" ADD CONSTRAINT "courses_subject_id_subjects_id_fk" FOREIGN KEY ("subject_id") REFERENCES "fibonacci"."subjects"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."practice_set_items" ADD CONSTRAINT "practice_set_items_set_id_practice_sets_id_fk" FOREIGN KEY ("set_id") REFERENCES "fibonacci"."practice_sets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."practice_set_items" ADD CONSTRAINT "practice_set_items_exercise_id_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "fibonacci"."exercises"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."practice_set_items" ADD CONSTRAINT "practice_set_items_exercise_id_version_exercise_versions_exercise_id_version_fk" FOREIGN KEY ("exercise_id","version") REFERENCES "fibonacci"."exercise_versions"("exercise_id","version") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."lesson_versions" ADD CONSTRAINT "lesson_versions_lesson_id_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "fibonacci"."lessons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."lessons" ADD CONSTRAINT "lessons_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "fibonacci"."topics"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."modules" ADD CONSTRAINT "modules_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "fibonacci"."courses"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."progress" ADD CONSTRAINT "progress_learner_id_learners_id_fk" FOREIGN KEY ("learner_id") REFERENCES "fibonacci"."learners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."progress" ADD CONSTRAINT "progress_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "fibonacci"."topics"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."practice_sets" ADD CONSTRAINT "practice_sets_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "fibonacci"."topics"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."topics" ADD CONSTRAINT "topics_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "fibonacci"."modules"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fibonacci"."exercise_versions" ADD CONSTRAINT "exercise_versions_exercise_id_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "fibonacci"."exercises"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "history" ON "fibonacci"."exercise_attempts" USING btree ("learner_id","exercise_id","created_at");--> statement-breakpoint
CREATE INDEX "lesson_order" ON "fibonacci"."lessons" USING btree ("topic_id","position");--> statement-breakpoint
CREATE INDEX "sets_by_topic" ON "fibonacci"."practice_sets" USING btree ("topic_id","position");