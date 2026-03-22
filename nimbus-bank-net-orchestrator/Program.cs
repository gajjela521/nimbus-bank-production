using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);

// Ensure services are documented natively on Swagger endpoints
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Nimbus Bank Orchestrator API", Version = "v1" });
});

// Configure simple dependency injection for the master orchestrator 
// and its semantic agent counterparts
builder.Services.AddSingleton<NimbusBank.Orchestrator.Services.Agents.MasterAgent>();
builder.Services.AddSingleton<NimbusBank.Orchestrator.Services.Agents.LoanDetailsAgent>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors(builder => builder
    .AllowAnyOrigin()
    .AllowAnyMethod()
    .AllowAnyHeader()
);

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
