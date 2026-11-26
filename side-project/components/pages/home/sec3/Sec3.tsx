"use client";

import "./Sec3.css";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";

gsap.registerPlugin(ScrollTrigger);

const textData = {
    title: "What people say about Team",
    reviews: [
        {
            name: "Chealsea Morgan",
            role: "CEO ot Subway",
            avatar: "/profile1.png",
            text: "Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convallis lacus blandit pretium sed non enim. Maecenas lacinia non orci at aliquam. Donec finibus, urna bibendum ultricies laoreet.",
        },
        {
            name: "Nick Cave",
            role: "CMO ot Nokia",
            avatar: "/profile2.png",
            text: "In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat volutpat. Curabitur fringilla in purus eget egestas. Etiam quis.",
        },
        {
            name: "Lana Rosenfeld",
            role: "Senior VP ot Pinterest",
            avatar: "/profile3.png",
            text: "Aliquam pulvinar vestibulum blandit. Donec sed nisl libero. Fusce dignissim luctus sem eu dapibus. Pellentesque vulputate quam a quam volutpat, sed ullamcorper erat commodo.",
        },
        {
            name: "Giorgio Moroder",
            role: "CTO ot Glovo",
            avatar: "/profile4.png",
            text: "Porta nisl dolor, molestie pellentesque elit molestie in. Morbi metus neque, elementum ullamcorper hendrerit eget, tincidunt et nisi. Sed magna nunc.",
        },
        {
            name: "Young Lean",
            role: "CEO ot Spotify",
            avatar: "/profile5.png",
            text: "Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat volutpat. Curabitur fringilla in purus eget egestas. Etiam quis.",
        },
    ],
};

export default function Sec3() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".sec3-header h2", {
                y: 50,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    once: true,
                },
            });

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: "+=150%",
                pin: true,
                scrub: 0.5,
                anticipatePin: 1,
                onUpdate: (self) => {
                    const swiper = swiperRef.current;
                    if (!swiper || swiper.destroyed) return;

                    const maxTranslate = swiper.maxTranslate();
                    const minTranslate = swiper.minTranslate();
                    const targetTranslate =
                        minTranslate + (maxTranslate - minTranslate) * self.progress;

                    swiper.setTransition(0);
                    swiper.setTranslate(targetTranslate);
                    swiper.updateActiveIndex();
                    swiper.updateSlidesClasses();
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handlePrev = () => {
        const swiper = swiperRef.current;
        if (!swiper) return;
        swiper.setTransition(400);
        swiper.slidePrev();
    };

    const handleNext = () => {
        const swiper = swiperRef.current;
        if (!swiper) return;
        swiper.setTransition(400);
        swiper.slideNext();
    };

    return (
        <section ref={sectionRef} className="main-section section-3">
            <div className="wrap-container">
                <div className="content-container">
                    <div className="sec3-header">
                        <h2>{textData.title}</h2>
                    </div>

                    <div className="sec3-swiper-area">
                        <Swiper
                            modules={[Navigation]}
                            onBeforeInit={(swiper) => {
                                swiperRef.current = swiper;
                            }}
                            slidesPerView="auto"
                            grabCursor={true}
                            watchSlidesProgress={true}
                            className="review-swiper"
                        >
                            {textData.reviews.map((item, idx) => (
                                <SwiperSlide key={idx} className="review-slide">
                                    <div className="review-card">
                                        <div className="stars-img">
                                            <Image
                                                src="/rating.png"
                                                alt="5 stars rating"
                                                width={160}
                                                height={28}
                                            />
                                        </div>

                                        <p className="review-text">{item.text}</p>

                                        <div className="reviewer-info">
                                            <div className="avatar">
                                                <Image
                                                    src={item.avatar}
                                                    alt={item.name}
                                                    width={56}
                                                    height={56}
                                                />
                                            </div>
                                            <div className="meta">
                                                <h4>{item.name}</h4>
                                                <span>{item.role}</span>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    <div className="sec3-nav">
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous review"
                            className="nav-arrow-btn"
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next review"
                            className="nav-arrow-btn"
                        >
                            →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
