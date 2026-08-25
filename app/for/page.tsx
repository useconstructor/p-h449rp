export default function Page() {
  return (
    <main className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="px-6 py-20 md:py-28 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-orange-500 font-mono text-sm uppercase tracking-wide mb-4">
            Industries
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Built around the way your team actually operates.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Start from familiar operating patterns, then let Supervisor adapt to the details of your work.
          </p>
        </div>
      </section>

      {/* Industries Grid Section */}
      <section className="px-6 pb-24 max-w-7xl mx-auto">
        {/* First Row - 2 cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Startup */}
          <a href="/for/startup" className="group block relative overflow-hidden rounded-lg">
            <img
              src="https://trysupervisor.com/_next/image?url=%2Fimages%2Findustries%2Fcurated%2Fstartup-grid.webp&w=1920&q=75&dpl=dpl_D9vqmuDy7TmJjfKwoUsiuN7YFRuf"
              alt="Startup"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">01</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Startup</h2>
              <p className="text-white/80 text-sm">
                Keep launches, product, customers, hiring and finance in check and automated as you scale.
              </p>
            </div>
          </a>

          {/* Local Business */}
          <a href="/for/local-business" className="group block relative overflow-hidden rounded-lg">
            <img
              src="https://trysupervisor.com/_next/image?url=%2Fimages%2Findustries%2Fcurated%2Flocal-business-grid.webp&w=1920&q=75&dpl=dpl_D9vqmuDy7TmJjfKwoUsiuN7YFRuf"
              alt="Local Business"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">02</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Local Business</h2>
              <p className="text-white/80 text-sm">
                Coordinate daily work, appointments, staff checks, and customer follow ups.
              </p>
            </div>
          </a>
        </div>

        {/* Second Row - 3 cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Logistics */}
          <a href="/for/logistics" className="group block relative overflow-hidden rounded-lg">
            <img
              src="https://trysupervisor.com/_next/image?url=%2Fimages%2Findustries%2Fcurated%2Flogistics-grid.webp&w=1920&q=75&dpl=dpl_D9vqmuDy7TmJjfKwoUsiuN7YFRuf"
              alt="Logistics"
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">03</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Logistics</h2>
              <p className="text-white/80 text-sm">
                Track routes, exceptions, handoffs, and updates without control-tower sprawl.
              </p>
            </div>
          </a>

          {/* Non Profits */}
          <a href="/for/non-profits" className="group block relative overflow-hidden rounded-lg">
            <img
              src="https://trysupervisor.com/_next/image?url=%2Fimages%2Findustries%2Fcurated%2Fnon-profits-grid.webp&w=1920&q=75&dpl=dpl_D9vqmuDy7TmJjfKwoUsiuN7YFRuf"
              alt="Non Profits"
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">04</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Non Profits</h2>
              <p className="text-white/80 text-sm">
                Keep programs, volunteers, donors, and reports moving with less manual chasing.
              </p>
            </div>
          </a>

          {/* Ecommerce */}
          <a href="/for/ecommerce" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-72 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">05</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Ecommerce</h2>
              <p className="text-white/80 text-sm">
                Monitor orders, inventory, support loops, campaigns, and fulfillment blockers.
              </p>
            </div>
          </a>
        </div>

        {/* Third Row - 3 cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Hotels and Stays */}
          <a href="/for/hotels-and-stays" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-72 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">06</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Hotels and Stays</h2>
              <p className="text-white/80 text-sm">
                Coordinate guest requests, housekeeping, maintenance, and team handoffs.
              </p>
            </div>
          </a>

          {/* Restaurants */}
          <a href="/for/restaurants" className="group block relative overflow-hidden rounded-lg">
            <img
              src="https://trysupervisor.com/_next/image?url=%2Fimages%2Findustries%2Fcurated%2Frestaurants-grid.webp&w=1920&q=75&dpl=dpl_D9vqmuDy7TmJjfKwoUsiuN7YFRuf"
              alt="Restaurants"
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">07</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Restaurants</h2>
              <p className="text-white/80 text-sm">
                Watch shifts, vendors, service issues, and repeat checks from one calm lane.
              </p>
            </div>
          </a>

          {/* Field Services */}
          <a href="/for/field-services" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-72 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">08</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Field Services</h2>
              <p className="text-white/80 text-sm">
                Give mobile teams a clearer way to report, escalate, and finish the work.
              </p>
            </div>
          </a>
        </div>

        {/* Fourth Row - 2 cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Gyms and Studios */}
          <a href="/for/gyms-and-studios" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-80 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">09</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Gyms and Studios</h2>
              <p className="text-white/80 text-sm">
                Run classes, memberships, staff tasks, and member follow ups without extra admin.
              </p>
            </div>
          </a>

          {/* Health Care and Clinics */}
          <a href="/for/healthcare" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-80 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">10</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Health Care and Clinics</h2>
              <p className="text-white/80 text-sm">
                Keep patient operations, staffing, forms, and follow ups coordinated.
              </p>
            </div>
          </a>
        </div>

        {/* Fifth Row - 3 cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Schools and Education */}
          <a href="/for/schools-and-education" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-72 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">11</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Schools and Education</h2>
              <p className="text-white/80 text-sm">
                Coordinate study plans, schedules, classes, parent communications, staff tasks and student follow ups.
              </p>
            </div>
          </a>

          {/* Agencies and Firms */}
          <a href="/for/agencies" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-72 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">12</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Agencies and Firms</h2>
              <p className="text-white/80 text-sm">
                Coordinate client work, cases, campaigns, approvals, and team updates in one operating view.
              </p>
            </div>
          </a>

          {/* Investors */}
          <a href="/for/investors" className="group block relative overflow-hidden rounded-lg">
            <div className="w-full h-72 bg-gray-200 group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono opacity-70">13</span>
                <span className="text-orange-500 text-sm font-medium group-hover:underline">See More</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Investors</h2>
              <p className="text-white/80 text-sm">
                Turn portfolio updates, founder asks, diligence notes, and follow ups into a calmer investing workflow.
              </p>
            </div>
          </a>
        </div>
      </section>
    </main>
  );
}