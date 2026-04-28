# Instrucciones de contexto

Este frontend Angular se conecta a un backend C# (.NET) ubicado en:
c:\Users\USUARIO\source\repos\

Proyectos backend:
- Microservicio.Clientes.Api (Controllers)
- Microservicio.Clientes.Business (DTOs, Services, Mappers)
- Microservicio.Clientes.DataManagement (DataModels, DataServices)
- Microservicio.Clientes.DataAccess (Entities, Repositories, EF Config)

Cuando se investigue un bug o se haga un cambio que involucre la 
comunicación con la API, revisar siempre ambos lados (frontend y backend) 
para verificar que los contratos coincidan.