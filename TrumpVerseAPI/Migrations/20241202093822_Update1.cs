using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrumpVerseAPI.Migrations
{
    /// <inheritdoc />
    public partial class Update1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Birthdate",
                table: "Staff");

            migrationBuilder.RenameColumn(
                name: "DatePosted",
                table: "Thoughts",
                newName: "Platform");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Platform",
                table: "Thoughts",
                newName: "DatePosted");

            migrationBuilder.AddColumn<DateTime>(
                name: "Birthdate",
                table: "Staff",
                type: "TEXT",
                nullable: true);
        }
    }
}
