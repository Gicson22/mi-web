import { Injectable, computed, signal } from '@angular/core';
import {
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
  StackGroup
} from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly profile = {
    fullName: 'Gicson Nelson Rivas Seminario',
    headline: 'Full Stack & Backend Java Developer',
    subheadline:
      'Construyo sistemas web en tiempo real, PWA offline-first y microservicios reactivos con Java (Spring Boot, WebFlux, Quarkus) y Angular (v12–v22).',
    location: 'Tumbes, Perú',
    phone: '+51 937 172 609',
    email: 'rgicson@gmail.com'
  };

  private readonly _projects = signal<ProjectItem[]>([
    {
      id: 'smart-menu',
      title: 'Rivson Smart Menú QR',
      subtitle: 'Plataforma gastronómica en tiempo real, KDS y control operativo por roles',
      category: 'Tiempo Real',
      problem:
        'Las comandas en papel o mensajes sueltos generan demoras, errores de cocina/barra y falta de trazabilidad entre mesas, turnos y caja.',
      technicalDecision:
        'Arquitectura reactiva en Angular 22 (Signals, RxJS) integrada a servicios en Java 17+ (Spring Boot / WebFlux) y flujo por sesión de mesa + KDS.',
      whyItMatters:
        'Sincroniza pedidos al instante entre cliente QR, mozo, cocina/barra, guardia y administración con control de turnos y arqueo.',
      architectureNotes: [
        'Escaneo QR por mesa con contexto de local y sesión activa.',
        'Tablero KDS y estados en vivo para cocina, barra y administración.',
        'Control de turnos, roles operativos y arqueo de caja.'
      ],
      stack: ['Angular 22', 'TypeScript', 'Signals', 'RxJS', 'Java 17+', 'Spring Boot', 'WebFlux'],
      youtubeId: 'qbYTPz-oMkY',
      links: [
        { label: 'Demo en YouTube', url: 'https://youtu.be/qbYTPz-oMkY', kind: 'youtube' },
        { label: 'App Operativa (Login)', url: 'https://rivson-smartmenu-app.vercel.app/login', kind: 'live' },
        {
          label: 'Vista Cliente QR (Mesa 13)',
          url: 'https://rivson-smartmenu-app.vercel.app/cliente?local=moscu&mesa=13',
          kind: 'live'
        }
      ],
      featured: true
    },
    {
      id: 'rivson-regalo-qr',
      title: 'Rivson Regalo QR',
      subtitle: 'Panel admin de configuración por cliente y experiencias digitales con QR',
      category: 'Full Stack',
      problem:
        'Cada cliente quiere armar una sorpresa distinta con sus propias fotos, música y notas personalizadas, y luego compartirla fácilmente mediante un QR o enlace.',
      technicalDecision:
        'Aplicación web con acceso de administrador donde configuro el regalo a medida de cada cliente (fotos, audio y mensajes) y genero su enlace/QR único.',
      whyItMatters:
        'Convierte una idea personalizada en una experiencia lista para compartir en segundos, manteniendo el control y la configuración centralizada.',
      architectureNotes: [
        'Acceso de administrador para configurar cada regalo según el cliente (fotos, música, notas y mensajes).',
        'Generación de enlace y QR dedicado para que el cliente lo comparta con la persona especial.',
        'Despliegue continuo en Vercel con reproducción fluida en móvil y escritorio.'
      ],
      stack: ['Angular', 'TypeScript', 'Firebase', 'Admin Panel', 'QR Flow', 'Vercel'],
      links: [
        {
          label: 'Ver Demo en Vercel',
          url: 'https://rivson-regalo-qr-app.vercel.app/regalo/RcOlejalZGdaDtmmvc2o',
          kind: 'live'
        }
      ],
      featured: true
    },
    {
      id: 'control-transferencias',
      title: 'Control y Transferencia de Pre-crías (PWA)',
      subtitle: 'Aplicación offline-first para captura operativa en campo y reportes PDF',
      category: 'Full Stack',
      problem:
        'En zonas operativas sin señal estable o sin internet, capturar muestreos de corte, densidades y transferencias en hojas sueltas retrasa reportes y provoca errores.',
      technicalDecision:
        'PWA construida con Angular (Signals, Computed, RxJS) y persistencia local offline-first con cálculos exactos y exportación directa a PDF.',
      whyItMatters:
        'Permite registrar operaciones sin conexión, calcular pesos y densidades en tiempo real y emitir reportes ejecutivos listos para control.',
      architectureNotes: [
        'Funcionamiento offline-first con estado reactivo basado en Signals y Computed.',
        'Cálculos de corte, densidad y peso en tiempo real sin pérdida de datos.',
        'Generación de reportes ejecutivos en PDF directamente desde la app.'
      ],
      stack: ['Angular', 'PWA', 'Signals', 'Computed', 'RxJS', 'TypeScript', 'PDF Export'],
      links: [
        { label: 'Abrir App en Vercel', url: 'https://control-precrias-app.vercel.app/', kind: 'live' }
      ],
      featured: true
    },
    {
      id: 'microservicios-cloud',
      title: 'Microservicios Reactivos & Cloud (Azure / AWS)',
      subtitle: 'Procesamiento asíncrono de alta concurrencia, plantillas S3 y AKS',
      category: 'Backend & Cloud',
      problem:
        'Servicios síncronos o acoplados sufren picos de latencia y alto consumo de memoria al procesar cargas concurrentes, plantillas y envíos masivos.',
      technicalDecision:
        'Microservicios no bloqueantes en Java 17+ con Spring WebFlux y Quarkus, desplegados en Azure (AKS, Ingress, Key Vault) e integrados con AWS S3.',
      whyItMatters:
        'Reduce latencias, optimiza consumo de recursos y automatiza generación de reportes y dispatch asíncrono de correos con gestión segura de secretos.',
      architectureNotes: [
        'Programación reactiva y no bloqueante con Spring WebFlux y Quarkus.',
        'Despliegue en Azure Kubernetes Service (AKS) con Ingress y Key Vault.',
        'Integración con AWS S3 para plantillas, reportes masivos y correos asíncronos.'
      ],
      stack: ['Java 17+', 'Spring WebFlux', 'Quarkus', 'Azure AKS', 'Key Vault', 'AWS S3'],
      links: [],
      featured: true
    }
  ]);

  private readonly _experiences = signal<ExperienceItem[]>([
    {
      period: 'Feb 2026 – Actualidad',
      role: 'Full Stack & Backend Java Developer',
      company: 'Freelance / Consultor Independiente',
      location: 'Remoto',
      highlights: [
        'Diseño y desarrollo de Rivson Smart Menú QR (Angular 22, Signals, RxJS, Java 17+, Spring Boot, WebFlux), Rivson Regalo QR y PWA offline-first de control operativo.',
        'Construcción de microservicios reactivos en Java 17+ (Spring WebFlux, Quarkus) desplegados en Azure (AKS, Ingress, Key Vault) con AWS S3 y envío asíncrono de correos.'
      ],
      stack: ['Java 17+', 'Spring Boot', 'WebFlux', 'Quarkus', 'Angular 22', 'Firebase', 'Azure AKS', 'AWS S3']
    },
    {
      period: 'Nov 2025 – Feb 2026',
      role: 'Full Stack & Backend Java Developer',
      company: 'NTT DATA Europe & Latam',
      location: 'Remoto',
      highlights: [
        'Desarrollo y troubleshooting de microservicios en Java 11/17+ con Spring Boot, Spring Cloud, Spring Security, OAuth2 y arquitecturas orientadas a eventos con Apache Kafka.',
        'Pruebas unitarias bajo Patrón AAA con JUnit 5 y Mockito (>85% cobertura) validadas en SonarQube y Fortify, más optimización en SQL Server (T-SQL) y Angular Guards.'
      ],
      stack: ['Java 11/17+', 'Spring Boot', 'Kafka', 'OAuth2', 'JUnit 5', 'Mockito', 'SonarQube', 'Angular']
    },
    {
      period: 'Mar 2023 – Nov 2025',
      role: 'Full Stack Developer',
      company: 'Sintad',
      location: 'Lima, Perú (Remoto)',
      highlights: [
        'Migración de aplicaciones empresariales de Angular 12 a Angular 17/18 (Standalone Components, Signals, Computed) reduciendo tiempos de carga en un 40%.',
        'APIs RESTful en Java Spring Boot con Clean Architecture y JPA/Hibernate sobre Oracle, SQL Server, PL/SQL y PostgreSQL, con GitLab CI/CD y SonarQube.'
      ],
      stack: ['Java', 'Spring Boot', 'Angular 12–18', 'Oracle', 'SQL Server', 'PostgreSQL', 'GitLab CI/CD']
    },
    {
      period: 'Jul 2021 – Mar 2023',
      role: 'Full Stack Web Developer',
      company: 'Hm Consulting',
      location: 'Lima, Perú (Remoto)',
      highlights: [
        'Desarrollo de interfaces web con Angular, TypeScript, HTML, CSS/SCSS y Bootstrap integradas a microservicios REST en Java Spring Boot.',
        'Modelado y consultas en SQL Server y MySQL, pruebas y documentación de APIs con Postman, Insomnia y Swagger/OpenAPI bajo Scrum.'
      ],
      stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'SQL Server', 'MySQL', 'Swagger/OpenAPI']
    }
  ]);

  readonly stackGroups: StackGroup[] = [
    {
      area: 'Backend & Arquitectura',
      items: [
        'Java (8, 11, 17+)',
        'Spring Boot',
        'Spring Cloud',
        'Spring Security / OAuth2',
        'Spring WebFlux',
        'Reactor / RxJava2',
        'Quarkus',
        'Apache Kafka',
        'Clean Architecture',
        'JPA / Hibernate',
        'REST APIs',
        'Retrofit / Feign Client'
      ]
    },
    {
      area: 'Frontend',
      items: [
        'Angular (v12–v22)',
        'TypeScript',
        'Signals & Computed',
        'RxJS',
        'NgRx',
        'Standalone Components',
        'Microfrontends',
        'PWA',
        'HTML5 / CSS3 / SCSS',
        'Bootstrap'
      ]
    },
    {
      area: 'Cloud, Datos & Calidad',
      items: [
        'Azure (AKS, Ingress, Key Vault)',
        'AWS S3',
        'Docker',
        'GitLab CI/CD',
        'Git Flow',
        'Oracle (PL/SQL)',
        'SQL Server (T-SQL)',
        'PostgreSQL',
        'MySQL',
        'MongoDB',
        'Firebase',
        'JUnit 5 & Mockito (AAA)',
        'SonarQube & Fortify',
        'Swagger / OpenAPI',
        'Postman & Insomnia'
      ]
    }
  ];

  readonly selectedCategory = signal<ProjectCategory>('Todos');
  readonly searchQuery = signal<string>('');
  readonly activeProject = signal<ProjectItem | null>(null);

  readonly experiences = this._experiences.asReadonly();
  readonly categories: ProjectCategory[] = ['Todos', 'Tiempo Real', 'Full Stack', 'Backend & Cloud'];

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this._projects().filter((project) => {
      const matchesCategory = category === 'Todos' || project.category === category;
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.problem.toLowerCase().includes(query) ||
        project.technicalDecision.toLowerCase().includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  });

  readonly totalFiltered = computed(() => this.filteredProjects().length);

  setCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  openProjectModal(project: ProjectItem): void {
    this.activeProject.set(project);
  }

  closeProjectModal(): void {
    this.activeProject.set(null);
  }
}