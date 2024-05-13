import { DOMAttributes, useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

// import function to register Swiper custom elements
import { register } from "swiper/element/bundle";
import { classNames } from "@/lib/classNames";

// register Swiper custom elements
register();

type CustomElement<T> = Partial<T & DOMAttributes<T> & { children: any }>;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ["swiper-container"]: CustomElement<any>;
      ["swiper-slide"]: CustomElement<any>;
    }
  }
}

export type CustomSwiperProps = {
  imagesPath: string[];
  className?: string;
};
export function CustomSwiper({ imagesPath, className }: CustomSwiperProps) {
  const [uuid, setUuid] = useState("");
  const swiperElRef = useRef(null);

  useEffect(() => {
    setUuid(uuidv4());

    // listen for Swiper events using addEventListener
    swiperElRef.current.addEventListener("slidechange", (e) => {
      console.log("slide changed");
    });
  }, []);

  useEffect(() => {
    if (!uuid) {
      return;
    }

    console.log("SWIPER INIT", `swiper-${uuid}`);
  }, [uuid]);

  {
    /* <!-- Slider main container --> */
  }
  return (
    <swiper-container //
      ref={swiperElRef}
      class={classNames(className)}
      navigation="true"
      style={{
        "--swiper-navigation-size": "25px",
      }}
      pagination="true"
      scrollbar="false"
    >
      {imagesPath?.length ? (
        imagesPath?.map((imagePath: string, i: number) => {
          return (
            <swiper-slide key={`custom-slide-${imagePath}-${i}`}>
              <div className="flex h-full w-full items-center justify-center">
                <img className="h-full w-full object-cover object-center" src={imagePath} />
              </div>
            </swiper-slide>
          );
        })
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <p>No image</p>
        </div>
      )}
    </swiper-container>
  );
}
