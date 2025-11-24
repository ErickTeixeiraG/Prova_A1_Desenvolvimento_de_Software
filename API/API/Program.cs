using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();
builder.Services.AddCors(
    options => options.AddPolicy("Acesso total",
    configs => configs.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod())
);
var app = builder.Build();

app.MapGet("/", () => "Erick_Teixeira_Germann");

//ENDPOINTS DE TAREFA
//GET: http://localhost:5000/api/chamado/listar
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrada");
});

//POST: http://localhost:5000/api/chamado/cadastrar
app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

PUT: http://localhost:5000/chamado/alterar/{id}
app.MapPut("/api/chamado/alterar/{ChamadoId}", static ([FromServices] AppDataContext ctx, [FromRoute] string ChamadoId) =>
{
    Chamado? resultado = ctx.Chamados.Find(ChamadoId);
    if (resultado is null)
    {
        return Results.NotFound("Produto não encontrado para alteração.");
    }

    if (resultado.Status == "Aberto")
    {
        resultado.Status = "Em atendimento";
        ctx.SaveChanges();
        return Results.Ok(resultado);
    }

    if (resultado.Status == "Em atendimento")
    {
        resultado.Status = "Resolvido";
        ctx.SaveChanges();
        return Results.Ok(resultado);
    }
    return Results.NotFound("Produto não encontrado para alteração ou já em status de resolvido");
});

//GET: http://localhost:5000/chamado/naoconcluidas
app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{   
    Chamado? resultado = ctx.Chamados.FirstOrDefault(x => x.Status == "Aberto" | x.Status == "Em atendimento");
    return Results.Ok(resultado);
    
});

//GET: http://localhost:5000/chamado/concluidas
app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    Chamado? resultado = ctx.Chamados.FirstOrDefault(x => x.Status == "Resolvido");

    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrada");
});

app.UseCors("Acesso total");
app.Run();
