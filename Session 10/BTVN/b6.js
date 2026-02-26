const players = [
    { name: "Ronaldo", goals: 30, assists: 10, matches: 38, yellowCards: 8 },
    { name: "Messi", goals: 25, assists: 20, matches: 38, yellowCards: 15 },
    { name: "Neymar", goals: 18, assists: 20, matches: 32, yellowCards: 13 },
    { name: "Mbappe", goals: 22, assists: 8, matches: 25, yellowCards: 5 } // Ít hơn 30 trận
];

/**
 * Hàm tạo báo cáo xếp hạng cầu thủ
 * @param {number} minMatches - Số trận tối thiểu để được xếp hạng
 * @param {Array} players - Mảng danh sách cầu thủ
 * @author HMD (26/02/2026)
 */
function generateRankingReport(minMatches, players) {
    //lọc cầu thủ thi đấu đủ số trận (Filter)
    let qualifiedPlayers = players.filter(p => p.matches >= minMatches);
    //tính toán các chỉ số bổ sung (Map)
    let rankedList = qualifiedPlayers.map(p => {
        let perf = (p.goals + p.assists) / p.matches;
        let eff = perf - (p.yellowCards / p.matches) * 10;
        return {
            ...p,
            performanceScore: parseFloat(perf.toFixed(2)),
            efficiencyScore: parseFloat(eff.toFixed(2))
        };
    });
    // sắp xếp theo nhiều tiêu chí (Sort)
    rankedList.sort((a, b) => {
        if (b.efficiencyScore !== a.efficiencyScore) {
            return b.efficiencyScore - a.efficiencyScore;
        }
        if (b.performanceScore !== a.performanceScore) {
            return b.performanceScore - a.performanceScore;
        }
        return b.goals - a.goals;
    });
    console.log(`XẾP HẠNG ĐỘI BÓNG (Từ ${minMatches} trận trở lên)`);
    let totalEff = 0;
    rankedList.forEach((p, index) => {
        console.log(`${index + 1}. ${p.name.padEnd(10)} - Efficiency: ${p.efficiencyScore.toFixed(2)} | Performance: ${p.performanceScore.toFixed(2)} | Goals: ${p.goals}`);
        totalEff += p.efficiencyScore;
    });
    console.log(`Tổng số cầu thủ xếp hạng: ${rankedList.length}`);
    if (rankedList.length > 0) {
        console.log(`Cầu thủ xuất sắc nhất: ${rankedList[0].name}`);
        // Tính trung bình )
        let topCount = Math.min(rankedList.length, 3);
        let sumTopEff = 0;
        for (let i = 0; i < topCount; i++) {
            sumTopEff += rankedList[i].efficiencyScore;
        }
        let avgEff = sumTopEff / topCount;
        console.log(`Trung bình efficiency top ${topCount}: ${avgEff.toFixed(2)}`);
    }
}
generateRankingReport(30, players);