document.addEventListener('DOMContentLoaded', function () {
    // adjustinig the svg
    const svg = d3.select("#myDataVis svg"), cw = +svg.attr("width"), ch = +svg.attr("height"),
          space = { t: 50, d: 50, r: 100, l: 100 },
          cwidth = cw - space.l - space.r, cheight = ch - space.t - space.d;
    
    let male_data, female_data;

    const x = d3.scaleTime().range([0, cwidth]);
    const y = d3.scaleLinear().range([cheight, 0]);

    //aligning grapgh

    const graph = svg.append("g").attr("transform", `translate(${space.l},${space.t})`);
    
    graph.append("g").attr("class", "x-axis").attr("transform", `translate(0,${cheight})`);
    graph.append("g").attr("class", "y-axis");
    graph.append("text").attr("x", cwidth / 2).attr("y", cheight + 40).attr("text-anchor", "middle").text("Year");
    graph.append("text").attr("transform", "rotate(-90)").attr("x", -cheight / 2).attr("y", -50).attr("text-anchor", "middle").text("Employment Rate");
    
    //take data from csv
    //
    Promise.all([d3.csv('data/females_data.csv', d3.autoType),d3.csv('data/males_data.csv', d3.autoType)
    ]).then(([females, males]) => {
        female_data = loading_data(females);
        male_data = loading_data(males);
        drawLolliPopChart("United States"); //This is to load united states as default
        console.log('Loaded the females_data.csv and males_data.csv');
    });
    //
    function loading_data(csv_data) { return csv_data.flatMap(row => {
            let og_year = new Date(+row.Year, 0, 1);
            return Object.keys(row).filter(ctry_selection => ctry_selection !== "Year").map(ctry_selection => ({Country: ctry_selection.trim(), Year: og_year, Rate: +row[ctry_selection] }));
        });
    }
    
    // Lollipop lines and circles
    //

    function drawLolliPopChart(ctry_selection) {
        let frate = female_data.filter(load_data => load_data.Country === ctry_selection);
        let mrate = male_data.filter(load_data => load_data.Country === ctry_selection);

        if (frate.length === 0 || mrate.length === 0) return;{
            console.warn(`No data found for ${ctry_selection}`);
        }

        x.domain([new Date(1990, 0, 1), new Date(2023, 0, 1)]);
        y.domain([0, d3.max([...frate, ...mrate], d => d.Rate)]);

        graph.select(".x-axis").transition().duration(1000).call(d3.axisBottom(x).ticks(10).tickFormat(d3.timeFormat("%Y")));
        graph.select(".y-axis").transition().duration(1000).call(d3.axisLeft(y));

        const loli_line = (graphdata, dt, lollicolour, gapping) => {
            const line = graph.selectAll(`.${graphdata}`).data(dt, d => d.Year);

            line.exit().transition().duration(500).attr("opacity", 0).remove();
            
            const round = line.enter().append("g").attr("class", graphdata);

            round.append("line")
                .attr("stroke", lollicolour) .attr("stroke-width", 2) .attr("x1", dt => x(dt.Year) + gapping) 
                .attr("x2", dt => x(dt.Year) + gapping) .attr("y1", cheight).attr("y2", cheight) .transition().duration(1000) .attr("y1", d => y(d.Rate));

            round.append("circle")
                .attr("fill", lollicolour) .attr("r", 5) .attr("cx", dt => x(dt.Year) + gapping) .attr("cy", cheight)
                .transition().duration(1000) .attr("cy", d => y(d.Rate));

            line.select("line").transition().duration(1000)
                .attr("y1", dt => y(dt.Rate)) .attr("x1", dt => x(dt.Year) + gapping) .attr("x2", dt => x(dt.Year) + gapping);

            line.select("circle").transition().duration(1000)
                .attr("cy", dt => y(dt.Rate)) .attr("cx", dt => x(dt.Year) + gapping);
        };

        // Uplolli Variables
        loli_line("lollipop_male", mrate, "#006064", 0);
        loli_line("lollipop_female", frate, "#E91E63", 10);
    }

    // extra credit automation
    d3.select("#country_list").on("change", function() { drawLolliPopChart(this.value); });

    // Legend in the right corner

    const legend = graph.append("g").attr("transform", `translate(${cwidth - 150}, -40)`);
    
    legend.append("rect").attr("width", 20).attr("height", 20).attr("fill", "#E91E63");
    legend.append("text").attr("x", 30).attr("y", 15).text("Female Employment Rate");

    legend.append("rect").attr("width", 20).attr("height", 20).attr("y", 25).attr("fill", "#006064");
    legend.append("text").attr("x", 30).attr("y", 40).text("Male Employment Rate");

console.log('trace:drawLolliPopChart()');

});


