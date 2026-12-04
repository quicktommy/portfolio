
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useEffect, useState } from "react";
import {
    Button,
    Glass,
    Menu,
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
    Toolbar,
    ToolbarTitle,
} from "glisse";
import { Sun, Moon, Copy } from "lucide-react";

const navigation = [
    {
        label: "Overview",
        items: [
            { value: "home", label: "Home", icon: "M3 8.5 9 3.5l6 5v6h-4v-4H7v4H3z" },
            { value: "about", label: "About", icon: "M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 15c.6-2.6 2.8-4 6-4s5.4 1.4 6 4" },
        ],
    },
    {
        label: "Portfolio",
        items: [
            { value: "projects", label: "Projects", icon: "M2.5 5.5a1 1 0 0 1 1-1H7l1.5 1.5h5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" },
            { value: "skills", label: "Skills", icon: "M9 2.5 11 7l4.5 2-4.5 2-2 4.5L7 11l-4.5-2L7 7z" },
            { value: "interests", label: "Interests", icon: "M9 2.5a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9zM6.5 16h5M7 18h4" },
            { value: "learning", label: "Learning", icon: "M2 6.5 9 3l7 3.5-7 3.5zM4 8v4c3 2.5 7 2.5 10 0V8M16 7v5" },
        ],
    },
    {
        label: "Connect",
        items: [
            { value: "contact", label: "Contact", icon: "M2.5 4.5h13v9h-13zM3 5l6 5 6-5" },
        ],
    },
];

const pageTitles = {
    home: "Home",
    about: "About",
    projects: "Projects",
    skills: "Skills",
    interests: "Interests",
    learning: "Learning",
    contact: "Contact",
};

const projects = [
    {
        title: "NixOS Configuration",
        subtitle: "A declarative Linux desktop environment",
        description:
            "A personal NixOS configuration built around a customized Hyprland desktop. The system uses Nix flakes and modular configuration to keep its setup organized, reproducible and easier to maintain.",
        details: [
            "Nix flakes for managing the system configuration",
            "Hyprland as the Wayland compositor",
            "Noctalia as the desktop shell",
            "A customized desktop environment and workflow",
        ],
        focus:
            "Exploring declarative system management, desktop customization and reproducible configuration.",
        tags: ["NixOS", "Nix Flakes", "Hyprland", "Noctalia", "Linux"],
        link: "https://github.com/quicktommy/nixos-config",
        linkLabel: "View configuration",
    },
    {
        title: "Hackintosh Tahoe EFI",
        subtitle: "macOS on a Lenovo IdeaPad Gaming 3",
        description:
            "An OpenCore EFI project for running macOS Tahoe on a Lenovo IdeaPad Gaming 3 15ARH05 powered by an AMD Ryzen 5 4600H. The repository provides separate boot configurations for installation and normal use.",
        details: [
            "Separate Recovery and Full EFI configurations",
            "Intel AX210 Wi-Fi and Bluetooth support",
            "OpenCore bootloader configuration",
            "Hardware-specific configuration and troubleshooting",
        ],
        focus:
            "Learning about macOS boot processes, ACPI, bootloader configuration and compatibility on non-Apple hardware.",
        tags: ["OpenCore", "macOS Tahoe", "EFI", "Ryzen", "Intel AX210"],
        link: "https://github.com/quicktommy/IdeaPad-Gaming-3-15ARH05-Hackintosh",
        linkLabel: "View repository",
    },
];

const skillGroups = [
    {
        title: "Operating Systems",
        description: "Working with different operating systems and their environments.",
        items: ["Linux", "NixOS", "macOS", "Windows"],
    },
    {
        title: "Desktop Environments",
        description: "Customizing desktop workflows and graphical environments.",
        items: ["Hyprland", "Noctalia", "Zsh"],
    },
    {
        title: "System Configuration",
        description: "Configuring, maintaining and troubleshooting system setups.",
        items: ["Nix Flakes", "Declarative Configuration", "OpenCore", "EFI"],
    },
    {
        title: "Development Tools",
        description: "Tools used to manage code and development projects.",
        items: ["Git", "GitHub", "VS Code"],
    },
    {
        title: "Programming & Databases",
        description: "Areas of programming and database development I'm studying.",
        items: ["Python", "SQL", "JavaScript", "React"],
    },
];

const learningItems = [
    {
        title: "Rust",
        description:
            "Exploring Rust fundamentals, its type system, ownership model and approach to building reliable software.",
        status: "In progress",
    },
    {
        title: "SQL & Databases",
        description:
            "Developing a stronger understanding of relational databases, SQL queries, data organization and PostgreSQL.",
        status: "In progress",
    },
];

function Icon({ d, size = 18 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={d} />
        </svg>
    );
}

function PageHeading({ eyebrow, title, description }) {
    return (
        <div className="page-heading">
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
        </div>
    );
}

function ProjectCard({ project }) {
    const markdown = `# ${project.title}

## ${project.subtitle}

${project.description}

### Technical overview
${project.details.map((detail) => `- ${detail}`).join("\n")}

### What I explored
${project.focus}

**Technologies:** ${project.tags.join(", ")}

[${project.linkLabel}](${project.link})`;

    const plainText = `${project.title}
${project.subtitle}

${project.description}

Technical overview
${project.details.map((detail) => `• ${detail}`).join("\n")}

What I explored
${project.focus}

Technologies: ${project.tags.join(", ")}

${project.linkLabel}: ${project.link}`;

    return (
        <Glass variant="clear" interactive className="project-card">
            <div className="panel-menu">
                <Menu
                    aria-label={`Copy ${project.title} content`}
                    icon={<Copy size={18} />}
                    items={[
                        {
                            label: "Copy as Markdown",
                            onSelect: () => navigator.clipboard.writeText(markdown),
                        },
                        {
                            label: "Copy as Plain Text",
                            onSelect: () => navigator.clipboard.writeText(plainText),
                        },
                    ]}
                />
            </div>

            <article className="project-content">
                <span className="card-label">PROJECT</span>
                <h2>{project.title}</h2>
                <h3>{project.subtitle}</h3>
                <p>{project.description}</p>

                <div className="project-details">
                    <span className="detail-label">Technical overview</span>
                    <ul>
                        {project.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                        ))}
                    </ul>
                </div>

                <div className="project-focus">
                    <span className="detail-label">What I explored</span>
                    <p>{project.focus}</p>
                </div>

                <div className="tags">
                    {project.tags.map((tag) => (
                        <span className="glass-tag" key={tag}>{tag}</span>
                    ))}
                </div>

                <a href={project.link} target="_blank" rel="noreferrer">
                    {project.linkLabel} <span>↗</span>
                </a>
            </article>
        </Glass>
    );
}

function HomePage({ setPage }) {
    return (
        <>
            <header className="home-hero">
                <span className="eyebrow">PERSONAL PORTFOLIO</span>
                <h1>
                    Tomás Durães<span className="blue-dot">.</span>
                </h1>
                <h2>Programming Student & Junior Developer</h2>
                <p>
                    Interested in software development, backend programming,
                    Linux, macOS and the relationship between hardware and software.
                </p>

                <div className="hero-actions">
                    <Button variant="filled" tint="#0A84FF" onClick={() => setPage("contact")}>
                        Get in touch
                    </Button>
                    <Button variant="glass" onClick={() => setPage("projects")}>
                        Explore projects
                    </Button>
                </div>
            </header>

            <section className="home-section">
                <div className="section-heading">
                    <span className="eyebrow">A QUICK INTRODUCTION</span>
                    <h2>What I'm about</h2>
                </div>

                <Glass variant="clear" interactive className="intro-panel">
                    <div className="panel-menu">
                        <Menu
                            aria-label="Introduction actions"
                            icon={<Copy size={18} />}
                            items={[
                                {
                                    label: "Copy as Markdown",
                                    onSelect: () => navigator.clipboard.writeText(`# What I'm about

I'm a programming student who enjoys understanding how software and computer systems work. I like experimenting with operating systems, configuring my own environments and turning technical ideas into practical projects.

My work currently sits around programming, Linux customization, macOS experimentation and computer troubleshooting.`),
                                },
                                {
                                    label: "Copy as Plain Text",
                                    onSelect: () => navigator.clipboard.writeText(`What I'm about

I'm a programming student who enjoys understanding how software and computer systems work. I like experimenting with operating systems, configuring my own environments and turning technical ideas into practical projects.

My work currently sits around programming, Linux customization, macOS experimentation and computer troubleshooting.`),
                                },
                            ]}
                        />
                    </div>

                    <div className="panel-content">
                        <p>
                            I'm a programming student who enjoys understanding
                            how software and computer systems work. I like
                            experimenting with operating systems, configuring
                            my own environments and turning technical ideas
                            into practical projects.
                        </p>
                        <p>
                            My work currently sits around programming, Linux
                            customization, macOS experimentation and computer
                            troubleshooting.
                        </p>
                        <button className="text-link" onClick={() => setPage("about")}>
                            More about me <span>→</span>
                        </button>
                    </div>
                </Glass>
            </section>

            <section className="home-section">
                <div className="section-heading">
                    <span className="eyebrow">SELECTED WORK</span>
                    <h2>Featured projects</h2>
                </div>

                <div className="project-grid">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>

                <button className="text-link section-link" onClick={() => setPage("projects")}>
                    See all project details <span>→</span>
                </button>
            </section>

            <section className="home-section">
                <div className="section-heading">
                    <span className="eyebrow">ALWAYS EXPLORING</span>
                    <h2>Current focus</h2>
                </div>

                <div className="focus-grid">
                    <Glass variant="clear" interactive className="focus-card">
                        <div className="panel-menu">
                            <Menu
                                aria-label="Programming focus actions"
                                icon={<Copy size={18} />}
                                items={[
                                    {
                                        label: "Copy as Markdown",
                                        onSelect: () => navigator.clipboard.writeText(`# Programming

Building my foundations in software development and backend technologies.`),
                                    },
                                    {
                                        label: "Copy as Plain Text",
                                        onSelect: () => navigator.clipboard.writeText(`Programming

Building my foundations in software development and backend technologies.`),
                                    },
                                ]}
                            />
                        </div>
                        <div className="panel-content">
                            <span className="card-label">DEVELOPMENT</span>
                            <h3>Programming</h3>
                            <p>Building my foundations in software development and backend technologies.</p>
                        </div>
                    </Glass>

                    <Glass variant="clear" interactive className="focus-card">
                        <div className="panel-menu">
                            <Menu
                                aria-label="Computer systems focus actions"
                                icon={<Copy size={18} />}
                                items={[
                                    {
                                        label: "Copy as Markdown",
                                        onSelect: () => navigator.clipboard.writeText(`# Computer systems

Exploring operating systems, configuration, hardware and troubleshooting.`),
                                    },
                                    {
                                        label: "Copy as Plain Text",
                                        onSelect: () => navigator.clipboard.writeText(`Computer systems

Exploring operating systems, configuration, hardware and troubleshooting.`),
                                    },
                                ]}
                            />
                        </div>
                        <div className="panel-content">
                            <span className="card-label">SYSTEMS</span>
                            <h3>Computer systems</h3>
                            <p>Exploring operating systems, configuration, hardware and troubleshooting.</p>
                        </div>
                    </Glass>
                </div>
            </section>
        </>
    );
}

function AboutPage() {
    return (
        <>
            <PageHeading
                eyebrow="A LITTLE ABOUT ME"
                title="About Me"
                description="My background, interests and approach to building things."
            />

            <Glass variant="clear" interactive className="content-panel">
                <div className="panel-menu">
                    <Menu
                        aria-label="About page actions"
                        icon={<Copy size={18} />}
                        items={[
                            {
                                label: "Copy as Markdown",
                                onSelect: () => navigator.clipboard.writeText(`# Who I am

I'm a programming student interested in software development, operating systems and the relationship between hardware and software.

I enjoy experimenting with different technologies, configuring Linux environments, exploring macOS on non-Apple hardware and learning how computer systems work. I'm also interested in hardware troubleshooting and diagnosing software and system issues.

## How I like to work

I learn by experimenting, researching problems and building practical projects. I enjoy understanding why something works, not just getting it to work.

This often means testing different configurations, investigating unexpected behaviour and refining a solution until it fits the intended workflow.

## AI-assisted development

I use AI-assisted tools to explore ideas, prototype features and support implementation. AI-generated code is a starting point, not a finished product: I review, test and refine it as part of my development process.

Vibe coding · AI-assisted development`),
                            },
                            {
                                label: "Copy as Plain Text",
                                onSelect: () => navigator.clipboard.writeText(`Who I am

I'm a programming student interested in software development, operating systems and the relationship between hardware and software.

I enjoy experimenting with different technologies, configuring Linux environments, exploring macOS on non-Apple hardware and learning how computer systems work. I'm also interested in hardware troubleshooting and diagnosing software and system issues.

How I like to work

I learn by experimenting, researching problems and building practical projects. I enjoy understanding why something works, not just getting it to work.

This often means testing different configurations, investigating unexpected behaviour and refining a solution until it fits the intended workflow.

AI-assisted development

I use AI-assisted tools to explore ideas, prototype features and support implementation. AI-generated code is a starting point, not a finished product: I review, test and refine it as part of my development process.

Vibe coding · AI-assisted development`),
                            },
                        ]}
                    />
                </div>

                <div className="panel-content prose">
                    <h2>Who I am</h2>
                    <p>
                        I'm a programming student interested in software
                        development, operating systems and the relationship
                        between hardware and software.
                    </p>
                    <p>
                        I enjoy experimenting with different technologies,
                        configuring Linux environments, exploring macOS on
                        non-Apple hardware and learning how computer systems
                        work. I'm also interested in hardware troubleshooting
                        and diagnosing software and system issues.
                    </p>

                    <div className="content-divider" />

                    <h2>How I like to work</h2>
                    <p>
                        I learn by experimenting, researching problems and
                        building practical projects. I enjoy understanding
                        why something works, not just getting it to work.
                    </p>
                    <p>
                        This often means testing different configurations,
                        investigating unexpected behaviour and refining a
                        solution until it fits the intended workflow.
                    </p>

                    <div className="content-divider" />

                    <h2>AI-assisted development</h2>
                    <p>
                        I use AI-assisted tools to explore ideas, prototype
                        features and support implementation. AI-generated
                        code is a starting point, not a finished product:
                        I review, test and refine it as part of my
                        development process.
                    </p>
                    <span className="glass-tag approach-tag">
                        Vibe coding · AI-assisted development
                    </span>
                </div>
            </Glass>
        </>
    );
}

function ProjectsPage() {
    return (
        <>
            <PageHeading
                eyebrow="WHAT I'VE BEEN BUILDING"
                title="Projects"
                description="A closer look at personal projects, technical experiments and the things I've learned along the way."
            />

            <div className="project-list">
                {projects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>

            <Glass variant="clear" interactive className="content-panel project-note">
                <div className="panel-menu">
                    <Menu
                        aria-label="Project note actions"
                        icon={<Copy size={18} />}
                        items={[
                            {
                                label: "Copy as Markdown",
                                onSelect: () => navigator.clipboard.writeText(`# Still building

This portfolio will grow as I work on new projects, explore technologies and document what I learn.`),
                            },
                            {
                                label: "Copy as Plain Text",
                                onSelect: () => navigator.clipboard.writeText(`Still building

This portfolio will grow as I work on new projects, explore technologies and document what I learn.`),
                            },
                        ]}
                    />
                </div>
                <div className="panel-content">
                    <span className="card-label">MORE TO COME</span>
                    <h2>Still building.</h2>
                    <p>
                        This portfolio will grow as I work on new projects,
                        explore technologies and document what I learn.
                    </p>
                </div>
            </Glass>
        </>
    );
}

function SkillsPage() {
    return (
        <>
            <PageHeading
                eyebrow="TOOLS & TECHNOLOGIES"
                title="Skills"
                description="Technologies and tools I've worked with or used in my personal projects and studies."
            />

            <div className="skill-grid">
                {skillGroups.map((group) => (
                    <Glass variant="clear" interactive className="skill-card" key={group.title}>
                        <div className="panel-menu">
                            <Menu
                                aria-label={`${group.title} actions`}
                                icon={<Copy size={18} />}
                                items={[
                                    {
                                        label: "Copy as Markdown",
                                        onSelect: () => navigator.clipboard.writeText(`# ${group.title}

${group.description}

${group.items.map((item) => `- ${item}`).join("\n")}`),
                                    },
                                    {
                                        label: "Copy as Plain Text",
                                        onSelect: () => navigator.clipboard.writeText(`${group.title}

${group.description}

${group.items.join(", ")}`),
                                    },
                                ]}
                            />
                        </div>
                        <div className="panel-content">
                            <h2>{group.title}</h2>
                            <p>{group.description}</p>
                            <div className="tags">
                                {group.items.map((item) => (
                                    <span className="glass-tag" key={item}>{item}</span>
                                ))}
                            </div>
                        </div>
                    </Glass>
                ))}
            </div>

            <p className="page-footnote">
                This is a snapshot of the technologies in my current toolkit,
                not a ranking of proficiency.
            </p>
        </>
    );
}

function InterestsPage() {
    return (
        <>
            <PageHeading
                eyebrow="WHAT I'M CURIOUS ABOUT"
                title="Technical Interests"
                description="The areas of technology I enjoy exploring beyond the classroom."
            />

            <div className="interest-list">
                <Glass variant="clear" interactive className="interest-panel">
                    <div className="panel-menu">
                        <Menu
                            aria-label="Linux interests actions"
                            icon={<Copy size={18} />}
                            items={[
                                {
                                    label: "Copy as Markdown",
                                    onSelect: () => navigator.clipboard.writeText(`# Linux & system customization

I enjoy exploring Linux distributions and shaping the desktop environment around my workflow. Projects involving NixOS, Hyprland and Noctalia have helped me understand system configuration and desktop customization.

Linux · NixOS · Hyprland · Noctalia`),
                                },
                                {
                                    label: "Copy as Plain Text",
                                    onSelect: () => navigator.clipboard.writeText(`Linux & system customization

I enjoy exploring Linux distributions and shaping the desktop environment around my workflow. Projects involving NixOS, Hyprland and Noctalia have helped me understand system configuration and desktop customization.

Linux · NixOS · Hyprland · Noctalia`),
                                },
                            ]}
                        />
                    </div>
                    <div className="panel-content">
                        <span className="card-label">01 · OPERATING SYSTEMS</span>
                        <h2>Linux & system customization</h2>
                        <p>
                            I enjoy exploring Linux distributions and shaping
                            the desktop environment around my workflow.
                            Projects involving NixOS, Hyprland and Noctalia
                            have helped me understand system configuration
                            and desktop customization.
                        </p>
                        <div className="tags">
                            {["Linux", "NixOS", "Hyprland", "Noctalia"].map((tag) => (
                                <span className="glass-tag" key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </Glass>

                <Glass variant="clear" interactive className="interest-panel">
                    <div className="panel-menu">
                        <Menu
                            aria-label="macOS interests actions"
                            icon={<Copy size={18} />}
                            items={[
                                {
                                    label: "Copy as Markdown",
                                    onSelect: () => navigator.clipboard.writeText(`# macOS & compatibility

I'm interested in macOS, its interface and its underlying system. Experimenting with OpenCore has also given me a practical way to explore bootloaders and hardware compatibility.

macOS · OpenCore · EFI · Hardware compatibility`),
                                },
                                {
                                    label: "Copy as Plain Text",
                                    onSelect: () => navigator.clipboard.writeText(`macOS & compatibility

I'm interested in macOS, its interface and its underlying system. Experimenting with OpenCore has also given me a practical way to explore bootloaders and hardware compatibility.

macOS · OpenCore · EFI · Hardware compatibility`),
                                },
                            ]}
                        />
                    </div>
                    <div className="panel-content">
                        <span className="card-label">02 · APPLE ECOSYSTEM</span>
                        <h2>macOS & compatibility</h2>
                        <p>
                            I'm interested in macOS, its interface and its
                            underlying system. Experimenting with OpenCore
                            has also given me a practical way to explore
                            bootloaders and hardware compatibility.
                        </p>
                        <div className="tags">
                            {["macOS", "OpenCore", "EFI", "Hardware compatibility"].map((tag) => (
                                <span className="glass-tag" key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </Glass>

                <Glass variant="clear" interactive className="interest-panel">
                    <div className="panel-menu">
                        <Menu
                            aria-label="Hardware interests actions"
                            icon={<Copy size={18} />}
                            items={[
                                {
                                    label: "Copy as Markdown",
                                    onSelect: () => navigator.clipboard.writeText(`# Computer hardware & troubleshooting

I'm interested in understanding how computer components work together, diagnosing problems and giving older hardware a second life through maintenance and software improvements.

PC hardware · Troubleshooting · Maintenance · Diagnostics`),
                                },
                                {
                                    label: "Copy as Plain Text",
                                    onSelect: () => navigator.clipboard.writeText(`Computer hardware & troubleshooting

I'm interested in understanding how computer components work together, diagnosing problems and giving older hardware a second life through maintenance and software improvements.

PC hardware · Troubleshooting · Maintenance · Diagnostics`),
                                },
                            ]}
                        />
                    </div>
                    <div className="panel-content">
                        <span className="card-label">03 · HARDWARE</span>
                        <h2>Computer hardware & troubleshooting</h2>
                        <p>
                            I'm interested in understanding how computer
                            components work together, diagnosing problems
                            and giving older hardware a second life through
                            maintenance and software improvements.
                        </p>
                        <div className="tags">
                            {["PC hardware", "Troubleshooting", "Maintenance", "Diagnostics"].map((tag) => (
                                <span className="glass-tag" key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </Glass>

                <Glass variant="clear" interactive className="interest-panel">
                    <div className="panel-menu">
                        <Menu
                            aria-label="Backend development interests actions"
                            icon={<Copy size={18} />}
                            items={[
                                {
                                    label: "Copy as Markdown",
                                    onSelect: () => navigator.clipboard.writeText(`# Backend development & computer systems

I'm interested in how applications work behind the scenes, how data is organized and how software interacts with the systems it runs on.

Backend development · Databases · Computer systems`),
                                },
                                {
                                    label: "Copy as Plain Text",
                                    onSelect: () => navigator.clipboard.writeText(`Backend development & computer systems

I'm interested in how applications work behind the scenes, how data is organized and how software interacts with the systems it runs on.

Backend development · Databases · Computer systems`),
                                },
                            ]}
                        />
                    </div>
                    <div className="panel-content">
                        <span className="card-label">04 · SOFTWARE</span>
                        <h2>Backend development & computer systems</h2>
                        <p>
                            I'm interested in how applications work behind
                            the scenes, how data is organized and how
                            software interacts with the systems it runs on.
                        </p>
                        <div className="tags">
                            {["Backend development", "Databases", "Computer systems"].map((tag) => (
                                <span className="glass-tag" key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </Glass>
            </div>
        </>
    );
}

function LearningPage() {
    return (
        <>
            <PageHeading
                eyebrow="CURRENTLY EXPLORING"
                title="Learning"
                description="Technologies and concepts I'm actively studying and developing my understanding of."
            />

            <div className="learning-grid">
                {learningItems.map((item) => (
                    <Glass variant="clear" interactive className="learning-card" key={item.title}>
                        <div className="panel-menu">
                            <Menu
                                aria-label={`${item.title} learning actions`}
                                icon={<Copy size={18} />}
                                items={[
                                    {
                                        label: "Copy as Markdown",
                                        onSelect: () => navigator.clipboard.writeText(`# ${item.title}

**${item.status}**

${item.description}`),
                                    },
                                    {
                                        label: "Copy as Plain Text",
                                        onSelect: () => navigator.clipboard.writeText(`${item.title}
${item.status}

${item.description}`),
                                    },
                                ]}
                            />
                        </div>
                        <div className="panel-content">
                            <span className="card-label">{item.status.toUpperCase()}</span>
                            <h2>{item.title}</h2>
                            <p>{item.description}</p>
                        </div>
                    </Glass>
                ))}
            </div>

            <Glass variant="clear" interactive className="content-panel learning-note">
                <div className="panel-menu">
                    <Menu
                        aria-label="Learning note actions"
                        icon={<Copy size={18} />}
                        items={[
                            {
                                label: "Copy as Markdown",
                                onSelect: () => navigator.clipboard.writeText(`# Practice makes understanding

I prefer learning concepts through small experiments and practical projects. This helps me connect theory with the way software and systems behave in real use.`),
                            },
                            {
                                label: "Copy as Plain Text",
                                onSelect: () => navigator.clipboard.writeText(`Practice makes understanding

I prefer learning concepts through small experiments and practical projects. This helps me connect theory with the way software and systems behave in real use.`),
                            },
                        ]}
                    />
                </div>
                <div className="panel-content">
                    <span className="card-label">LEARNING BY DOING</span>
                    <h2>Practice makes understanding.</h2>
                    <p>
                        I prefer learning concepts through small experiments
                        and practical projects. This helps me connect theory
                        with the way software and systems behave in real use.
                    </p>
                </div>
            </Glass>
        </>
    );
}

function ContactPage() {
    return (
        <>
            <PageHeading
                eyebrow="LET'S CONNECT"
                title="Get in touch"
                description="Have a question about a project or want to get in contact? Here's where to find me."
            />

            <Glass variant="clear" interactive className="contact-panel">
                <div className="panel-menu">
                    <Menu
                        aria-label="Contact actions"
                        icon={<Copy size={18} />}
                        items={[
                            {
                                label: "Copy as Markdown",
                                onSelect: () => navigator.clipboard.writeText(`# Let's talk

I'm open to conversations about programming, computer systems, personal projects and technology.

Email: tomas.duraes2009@gmail.com
GitHub: https://github.com/quicktommy`),
                            },
                            {
                                label: "Copy as Plain Text",
                                onSelect: () => navigator.clipboard.writeText(`Let's talk

I'm open to conversations about programming, computer systems, personal projects and technology.

Email: tomas.duraes2009@gmail.com
GitHub: https://github.com/quicktommy`),
                            },
                        ]}
                    />
                </div>
                <div className="panel-content">
                    <h2>Let's talk.</h2>
                    <p>
                        I'm open to conversations about programming,
                        computer systems, personal projects and technology.
                    </p>

                    <div className="contact-actions">
                        <Button
                            variant="filled"
                            tint="#0A84FF"
                            onClick={() => {
                                window.location.href = "mailto:tomas.duraes2009@gmail.com";
                            }}
                        >
                            Send me an email
                        </Button>
                        <Button
                            variant="glass"
                            onClick={() => {
                                window.open(
                                    "https://github.com/quicktommy",
                                    "_blank",
                                    "noopener,noreferrer"
                                );
                            }}
                        >
                            GitHub ↗
                        </Button>
                    </div>
                </div>
            </Glass>
        </>
    );
}

function App() {
    const [activePage, setActivePage] = useState("home");
    const [theme, setTheme] = useState(
        () => document.documentElement.dataset.theme || "dark"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);

        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute(
                "content",
                theme === "dark" ? "#1c1c1e" : "#f5f5f7"
            );
    }, [theme]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [activePage]);

    function renderPage() {
        switch (activePage) {
            case "about":
                return <AboutPage />;
            case "projects":
                return <ProjectsPage />;
            case "skills":
                return <SkillsPage />;
            case "interests":
                return <InterestsPage />;
            case "learning":
                return <LearningPage />;
            case "contact":
                return <ContactPage />;
            default:
                return <HomePage setPage={setActivePage} />;
        }
    }

    return (
        <SidebarProvider breakpoint={700} shortcut={false}>
            <div className="page-scene" data-glisse-backdrop>
                <div className="ambient ambient-blue" />
                <div className="ambient ambient-purple" />
                <div className="ambient ambient-pink" />

                <Sidebar aria-label="Portfolio navigation" value={activePage} onValueChange={setActivePage}>
                    <SidebarHeader>
                        <div className="sidebar-brand">
                            <SidebarTrigger aria-label="Toggle sidebar" />
                            <span>Tomás Durães<span className="blue-dot">.</span></span>
                        </div>
                    </SidebarHeader>

                    <SidebarContent>
                        {navigation.map((group) => (
                            <SidebarGroup key={group.label}>
                                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {group.items.map((item) => (
                                            <SidebarMenuItem key={item.value}>
                                                <SidebarMenuButton value={item.value}>
                                                    <Icon d={item.icon} />
                                                    <span>{item.label}</span>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>
                        ))}
                    </SidebarContent>

                    <SidebarFooter>
                        <div className="sidebar-footer-note">
                            <span className="status-dot" />
                            <span>Personal portfolio</span>
                        </div>
                    </SidebarFooter>
                </Sidebar>

                <SidebarInset className="app-inset">
                    <div className="container">
                        <Toolbar
                            aria-label="Portfolio toolbar"
                            className="app-toolbar"
                            items={[
                                [
                                    {
                                        label: pageTitles[activePage],
                                        onSelect: () =>
                                            window.scrollTo({
                                                top: 0,
                                                behavior: "smooth",
                                            }),
                                    },
                                ],
                                "spacer",
                                [
                                    {
                                        label: "GitHub",
                                        icon: <Icon d="M9 2.5a6.5 6.5 0 0 0-2.05 12.67c.33.06.45-.14.45-.32v-1.25c-1.84.4-2.23-.78-2.23-.78-.3-.76-.74-.96-.74-.96-.6-.41.05-.4.05-.4.66.05 1.01.68 1.01.68.59 1.01 1.55.72 1.93.55.06-.43.23-.72.42-.89-1.47-.17-3.02-.74-3.02-3.28 0-.72.26-1.31.68-1.77-.07-.17-.3-.84.06-1.75 0 0 .56-.18 1.79.68a6.2 6.2 0 0 1 3.26 0c1.24-.86 1.79-.68 1.79-.68.36.91.13 1.58.06 1.75.42.46.68 1.05.68 1.77 0 2.55-1.55 3.11-3.03 3.27.24.21.45.61.45 1.23v1.83c0 .18.12.39.46.32A6.5 6.5 0 0 0 9 2.5z" />,
                                        onSelect: () => {
                                            window.open(
                                                "https://github.com/quicktommy",
                                                "_blank",
                                                "noopener,noreferrer"
                                            );
                                        },
                                    },
                                    {
                                        label: theme === "dark" ? "Light appearance" : "Dark appearance",
                                        icon: theme === "dark"
                                            ? <Sun size={18} />
                                            : <Moon size={18} />,
                                        onSelect: () => setTheme(theme === "dark" ? "light" : "dark"),
                                    },
                                ],
                            ]}
                        />

                        <main className="page-content" key={activePage}>
                            {renderPage()}
                        </main>

                        <footer className="app-footer">
                            <span>© {new Date().getFullYear()} Tomás Durães</span>
                            <span>Built with curiosity.</span>
                        </footer>
                    </div>
                </SidebarInset>
            </div>

            <Analytics />
            <SpeedInsights />
        </SidebarProvider>
    );
}

export default App;
