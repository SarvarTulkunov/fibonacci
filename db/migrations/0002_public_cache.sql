CREATE TABLE "fibonacci"."publication" (
	"singleton" boolean PRIMARY KEY DEFAULT true NOT NULL,
	"release" uuid DEFAULT gen_random_uuid() NOT NULL,
	CONSTRAINT "one_publication" CHECK ("fibonacci"."publication"."singleton")
);
--> statement-breakpoint
INSERT INTO "fibonacci"."publication" DEFAULT VALUES;
--> statement-breakpoint
CREATE INDEX "correct_exercises" ON "fibonacci"."exercise_attempts" USING btree ("learner_id","exercise_id","hint") WHERE "fibonacci"."exercise_attempts"."correct";
