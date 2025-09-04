CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "fullname" Varchar(50) NOT NULL
    "name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "Birth_date" TIMESTAMP
    "dateaccount" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");
