interface PawWellLogoProps {
  className?: string;
}

export function PawWellLogo({ className = '' }: PawWellLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {/* Dog & Cat silhouette line-art mark matching reference */}
      <svg
        viewBox="0 0 64 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-12 shrink-0 text-[#123F35]"
        aria-hidden="true"
      >
        {/* Dog head & ear on left */}
        <path
          d="M11 35C7.2 35 4.5 32.1 4.5 28.2C4.5 25.4 5.9 23.1 7.6 21.6C7.1 18.9 7.8 14.2 10.8 11.7C13.2 9.7 16.5 9.8 18.8 11.5C20.5 10.6 23.2 10.5 25.3 11.6C27.2 12.6 28.9 14.8 29.8 17.6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dog floppy ear */}
        <path
          d="M11.8 15.2C10.1 17.4 9.5 20.6 10.6 22.8C11.5 24.5 13.7 24.4 14.5 22.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Dog eyes & nose */}
        <circle cx="15.2" cy="18.2" r="1.25" fill="currentColor" />
        <circle cx="22.8" cy="18.2" r="1.25" fill="currentColor" />
        <path
          d="M17.8 23.2C17.8 22.4 20.2 22.4 20.2 23.2C20.2 24.2 19 25 19 25C19 25 17.8 24.2 17.8 23.2Z"
          fill="currentColor"
        />
        <path
          d="M16.2 27.1C17.1 28.2 18.5 28.3 19 27.3C19.5 28.3 20.9 28.2 21.8 27.1"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Dog collar accent */}
        <path
          d="M12.2 33.4C15.5 34.4 21.8 34.4 26 33.4"
          stroke="#B9684C"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Cat head on right */}
        <path
          d="M31.5 34.5C29.4 32.5 28.4 29.4 29.2 25.8C29.7 23.5 30.8 21.8 32.2 20.6L32.8 12.6L38.4 16.9C40.7 16.2 43.5 16.2 45.8 16.9L51.4 12.6L52 20.6C54.2 22.6 55.5 25.6 55 29.1C54.5 32.4 51.8 35 48.2 35H34.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cat eyes, nose & whiskers */}
        <circle cx="37.4" cy="24.2" r="1.2" fill="currentColor" />
        <circle cx="46.8" cy="24.2" r="1.2" fill="currentColor" />
        <path
          d="M41.1 27.5H43.1L42.1 29L41.1 27.5Z"
          fill="#B9684C"
        />
        <path
          d="M32.4 27.2L35.4 27.7M32.2 29.6L35.2 29.5M49 27.7L52 27.2M49.2 29.5L52.2 29.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="text-[21px] font-bold tracking-tight text-[#123F35]">
          PawWell
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#6F7772]">
          VETERINARY CARE
        </span>
      </div>
    </div>
  );
}
