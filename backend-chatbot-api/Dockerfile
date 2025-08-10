FROM mcr.microsoft.com/dotnet/aspnet:7.0 as base
WORKDIR /

FROM mcr.microsoft.com/dotnet/sdk:7.0 AS build
COPY . /src
WORKDIR /src
RUN ls
RUN dotnet build "backend-api.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "backend-api.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "backend-api.dll"]