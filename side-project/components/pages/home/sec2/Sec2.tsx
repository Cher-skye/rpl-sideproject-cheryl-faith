"use client";

import "./Sec2.css";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const textData = {
    title: "Chats for your\ndistributed teams",
    desc: "Team combines the immediacy of real-time chat\nwith an email threading model. With Team, you can\ncatch up on important conversations while ignoring\nirrelevant ones.",
    cta: "Learn more",

    title2: "Chats for your\ndistributed teams",
    desc2: "Team combines the immediacy of real-time chat\nwith an email threading model. With Team, you can\ncatch up on important conversations while ignoring\nirrelevant ones.",
    cta2: "Learn more",

    title3: "Choose how you\nwant to work",
    desc3: "In Team, you’ve got all the flexibility to work when,\nwhere and how it’s best for you. You can easily chat,\nsend audio and video clips, or hop on a huddle to\ntalk things out live.",
    cta3: "Learn more",

    title4: "Move faster with\nyour Team tools",
    desc4: "With your other work apps connected to Team, you \ncan work faster by switching tabs less. And with \npowerful tools like Workflow Builder, you can \nautomate away routine tasks.",
    cta4: "Learn more",
};

export default function Sec2() {
    const sectionRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const triggerConfig = (selector: string) => ({
                trigger: selector,
                start: "top 50%",
                once: true,
            });

            // ROW 1
            gsap.from(".sec2-row-1 .sec2-left > *", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-1"),
            });

            gsap.from(".sec2-row-1 .mockup-layer", {
                scale: 0.5,
                opacity: 0,
                duration: 0.9,
                stagger: 0.4,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-1"),
            });

            // ROW 2
            gsap.from(".sec2-row-2 .layer-main-photo", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-2"),
            });

            gsap.from(".sec2-row-2 .photo-layer:not(.layer-main-photo)", {
                scale: 0.5,
                opacity: 0,
                duration: 0.8,
                delay: 0.2,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-2"),
            });

            gsap.from(".sec2-row-2 .sec2-text-right > *", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-2"),
            });

            // ROW 3
            gsap.from(".sec2-row-3 .layer-main-photo", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-3"),
            });

            gsap.from(".sec2-row-3 .photo-layer:not(.layer-main-photo)", {
                scale: 0.5,
                opacity: 0,
                duration: 0.8,
                stagger: 0.25,
                delay: 0.2,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-3"),
            });

            gsap.from(".sec2-row-3 .sec2-text-right > *", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-3"),
            });

            // ROW 4
            gsap.from(".sec2-row-4 .layer-main-photo", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-4"),
            });

            gsap.from(".sec2-row-4 .photo-layer:not(.layer-main-photo)", {
                scale: 0.5,
                opacity: 0,
                duration: 0.8,
                stagger: 0.25,
                delay: 0.2,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-4"),
            });

            gsap.from(".sec2-row-4 .sec2-text-right > *", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: triggerConfig(".sec2-row-4"),
            });

            const timer = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 300);

            return () => clearTimeout(timer);
        }, sectionRef);

        return () => ctx.revert();
    }, []);


    return (
        <section ref={sectionRef} className="main-section section-2">
            <div className="wrap-container">
                <div className="sec2-inner">
                    {/* row 1 */}
                    <div className="content-container sec2-row-1">
                        <div className="sec2-left">
                            <h2>{textData.title}</h2>
                            <p>{textData.desc}</p>
                            <a href="#" className="learn-more">
                                <span>{textData.cta}</span>
                                <span className="arrow">→</span>
                            </a>
                        </div>

                        <div className="sec2-right">
                            <div className="mockup-wrapper">
                                <div className="mockup-layer layer-task">
                                    <Image
                                        src="/taskto.png"
                                        alt="Task Today"
                                        width={320}
                                        height={560}
                                    />
                                </div>

                                <div className="mockup-layer layer-dashboard">
                                    <Image
                                        src="/dashboard.png"
                                        alt="Team Dashboard"
                                        width={900}
                                        height={850}
                                    />
                                </div>

                                <div className="mockup-layer layer-mentor">
                                    <Image
                                        src="/mentor.png"
                                        alt="Mentor Card"
                                        width={420}
                                        height={260}
                                    />
                                </div>

                                <div className="mockup-layer layer-icon">
                                    <Image
                                        src="/send.png"
                                        alt="Send Icon"
                                        width={90}
                                        height={90}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* row 2 */}
                    <div className="content-container sec2-row-2">
                        <div className="sec2-photo-left">
                            <div className="photo-wrapper">
                                <div className="photo-layer layer-main-photo">
                                    <Image
                                        src="/img2.png"
                                        alt="Remote Worker"
                                        width={600}
                                        height={600}
                                    />
                                </div>

                                <div className="photo-layer layer-calendar">
                                    <Image
                                        src="/calendar.png"
                                        alt="Calendar"
                                        width={320}
                                        height={280}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="sec2-text-right">
                            <h2>{textData.title2}</h2>
                            <p>{textData.desc2}</p>
                            <a href="#" className="learn-more">
                                <span>{textData.cta2}</span>
                                <span className="arrow">→</span>
                            </a>
                        </div>
                    </div>

                    {/* row 3 */}
                    <div className="content-container sec2-row-3">
                        <div className="sec2-photo-right">
                            <div className="photo-wrapper">
                                <div className="photo-layer layer-main-photo">
                                    <Image
                                        src="/img3.png"
                                        alt="Remote Worker"
                                        width={600}
                                        height={600}
                                    />
                                </div>

                                <div className="photo-layer layer-mentor-small">
                                    <Image
                                        src="/mentor2.png"
                                        alt="Mentor"
                                        width={320}
                                        height={280}
                                    />
                                </div>

                                <div className="photo-layer layer-prog-small">
                                    <Image
                                        src="/prog.png"
                                        alt="Progress"
                                        width={320}
                                        height={280}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="sec2-text-right">
                            <h2>{textData.title3}</h2>
                            <p>{textData.desc3}</p>
                            <a href="#" className="learn-more">
                                <span>{textData.cta3}</span>
                                <span className="arrow">→</span>
                            </a>
                        </div>
                    </div>

                    {/* row 4 */}
                    <div className="content-container sec2-row-4">
                        <div className="sec2-photo-right">
                            <div className="photo-wrapper">
                                <div className="photo-layer layer-main-photo">
                                    <Image
                                        src="/img4.png"
                                        alt="Remote Worker"
                                        width={600}
                                        height={600}
                                    />
                                </div>

                                <div className="photo-layer layer-prog2-small">
                                    <Image
                                        src="/prog2.png"
                                        alt="Progress"
                                        width={320}
                                        height={280}
                                    />
                                </div>

                                <div className="photo-layer layer-mentor3-small">
                                    <Image
                                        src="/mentor3.png"
                                        alt="Mentor"
                                        width={320}
                                        height={280}
                                    />
                                </div>

                            </div>
                        </div>

                        <div className="sec2-text-right">
                            <h2>{textData.title4}</h2>
                            <p>{textData.desc4}</p>
                            <a href="#" className="learn-more">
                                <span>{textData.cta4}</span>
                                <span className="arrow">→</span>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
