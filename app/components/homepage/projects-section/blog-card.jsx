// @flow strict
import Image from 'next/image';
import Link from 'next/link';

function ProjectCard({ blog, priority = false }) {
  return (
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] w-full overflow-hidden">
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>

      <div className="px-4 lg:px-6 py-3 lg:py-4 relative">
        <p className="ml-3 text-center text-[#16f2b3] text-base lg:text-xl">
          {blog.title}
        </p>
      </div>

      <div className="overflow-hidden border-t-[2px] border-indigo-900">
        <div className="h-44 lg:h-52 w-full cursor-pointer overflow-hidden">
          <Image
            src={blog?.cover_image}
            height={1080}
            width={1920}
            className="h-full w-full object-cover transition-all duration-300 group-hover:scale-110"
            alt={blog.title}
            priority={priority}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        <div className="px-4 lg:px-6 py-4 lg:py-5">
          <div className="mb-3 flex items-center justify-between text-sm text-[#16f2b3]">
            <span>{blog.published_at}</span>
          </div>

          <p className="mb-3 text-sm leading-6 text-[#d3d8e8] line-clamp-4">
            {blog.description}
          </p>

          {blog.tools?.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {blog.tools.slice(0, 4).map((tool, index) => (
                <span
                  key={`${blog.title}-${tool}-${index}`}
                  className="rounded-full border border-[#2f3f5f] bg-[#131936] px-2.5 py-1 text-[11px] uppercase tracking-wide text-[#16f2b3]"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          {blog.url ? (
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={blog.url}
              className="inline-flex items-center text-sm font-medium text-violet-400 transition hover:text-violet-300"
            >
              View project
            </Link>
          ) : (
            <span className="inline-flex items-center text-sm font-medium text-gray-500">
              No URL available
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;