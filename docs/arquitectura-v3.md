# Diagrama y Documentación de Arquitectura — Versión 3.0

**Proyecto:** MiApp · GeoSport Radar v3.0  
**Arquitectura:** Cliente Móvil Híbrido (Ionic 9 / Angular 22 / Capacitor 8) + Servicios Web REST (PHP 8 / MySQL) + Módulo Geoinformático Python (`leafmap`)

---

## 1. Vista General de Arquitectura por Capas

```mermaid
flowchart TB
    subgraph Client["Capa Cliente Móvil (Android APK / PWA)"]
        subgraph Views["Presentación (NgModules + Ionic Components)"]
            VLogin["LoginPage<br/>Autenticación + Modo Demo + IP"]
            V1["Tab1: Sesión & Avatar"]
            V2["Tab2: CRUD Usuarios"]
            V3["Tab3: Oráculo + Voz/Audio IA"]
            V4["Tab4: Mapa Leaflet / Leafmap"]
            V5["Tab5: Reglas + Sensores + Radar"]
        end

        subgraph Business["Lógica de Negocio y Estado Reactivo (RxJS)"]
            SAuth["AuthService & AuthGuard"]
            SConn["ConnectionService"]
            SApi["ApiClientService (Axios)<br/>+ ApiDiagnostic + ApiErrorModal"]
            SUser["UserService"]
            SOracle["OracleService"]
            SSync["SyncService & NetworkService"]
            SGeo["GeoService (GNSS + Haversine)"]
            SSens["SensorService (MEMS + Debounce)"]
            SRules["ContextRulesService (Rules Engine)"]
        end

        subgraph Native["Capa de Persistencia Local y Hardware"]
            SCache["CacheService (@capacitor/preferences)"]
            SW["Angular Service Worker (ngsw-config.json)"]
            Cap["Capacitor Bridge<br/>Network · Motion · Haptics · Geolocation · Battery"]
        end
    end

    subgraph Server["Capa Servidor y Datos Remotos"]
        REST["API REST PHP 8 (PDO)<br/>login.php · users.php · predictions.php"]
        MySQL[("MariaDB / MySQL<br/>users · auth_tokens · predictions")]
        Esri["Esri ArcGIS Tile Servers<br/>World_Street_Map / World_Topo_Map"]
        Leaf["Python Leafmap Pipeline<br/>backend/generate_leafmap.py"]
    end

    Views --> Business
    SAuth & SUser & SOracle --> SApi
    SApi --> SConn
    SApi -- "HTTPS/HTTP JSON + Bearer" --> REST
    REST --> MySQL
    SSync --> SCache
    SGeo & SSens & SSync --> Cap
    SGeo & SSens --> SRules
    V4 --> Esri
    V4 -. "HTML embebido seguro" .-> Leaf
    Views --> SW
```

---

## 2. Flujo de Datos Offline y Recuperación de Conexión

```mermaid
sequenceDiagram
    participant U as Usuario
    participant App as Tab2 / Tab3 / Tab5
    participant Net as NetworkService + SyncService
    participant Cache as CacheService (Preferences)
    participant API as API REST (PHP/MySQL)

    U->>App: Solicita Usuarios / Predicciones
    alt Con Conexión (Online)
        App->>API: GET /users.php o /predictions.php (Bearer Token)
        API-->>App: 200 OK (JSON)
        App->>Cache: Guardar copia con timestamp savedAt
        App-->>U: Renderiza datos en vivo
    else Sin Conexión (Offline)
        Net-->>App: Evento offline detectado
        App->>Cache: Leer copia local o dataset embebido
        Cache-->>App: Datos locales + savedAt
        App-->>U: Muestra datos locales + Banner Offline (sin error bloqueante)
    end
    Note over Net,API: Al recuperar señal Wi-Fi / Celular
    Net-->>App: Evento online detectado
    Net->>API: SyncService.syncRemoteData()
    API-->>Cache: Actualiza caché local automáticamente
    Net-->>U: Banner "Conexión recuperada · Datos sincronizados"
```

---

## 3. Árbol de Decisión del Motor de Reglas Contextual

```mermaid
flowchart TD
    HW["Sensores y Subsistemas<br/>(GPS + Red + Batería + Acelerómetro)"] --> RX["ContextRulesService<br/>combineLatest() en RxJS"]
    RX --> NET{"¿isOnline == true?"}
    NET -- "No" --> R2["Regla 2: Resiliencia Offline<br/>• Suspender HTTP<br/>• Brújula trigonométrica local<br/>• Caché de sedes"]
    NET -- "Sí" --> BAT{"¿battery <= 20% y !charging?"}
    BAT -- "Sí" --> R3["Regla 3: Eco-Ahorro<br/>• Tema Black OLED<br/>• Suspender 60 Hz MEMS<br/>• GPS en modo pasivo"]
    BAT -- "No" --> GEO{"¿Distancia a estadio <= 5 km?"}
    GEO -- "Sí" --> R1["Regla 1: Fan Zone VIP<br/>• Credencial VIP y aforo<br/>• Check-in con vibración háptica"]
    GEO -- "No" --> BASE["Estado Base Normal<br/>• Radar Haversine + Leafmap"]
```
