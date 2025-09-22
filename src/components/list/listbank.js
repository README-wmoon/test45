// 기능 없이 퍼블리싱만 하는 정적 테이블 컴포넌트
import React from "react";
import "./listbank.css";

const rows = [
  ["한국은행","금융통계","예금통계","95%","/api/v1/deposit","2024-06-01","2024-06-10","2024-06-05",["은행","민간"]],
  ["통계청","금융통계","예금통계","99%","/api/v1/deposit","2022-11-10","2024-05-20","2024-06-05",["은행","민간"]],
  ["금융감독원","금융통계","예금통계","86%","/api/v1/fss/deposit","2023-03-15","2024-06-15","2024-06-20",["은행","민간"]],
  ["국민은행","금융통계","예금통계","71%","/api/v1/kb/deposit","2023-02-20","2024-06-10","2024-06-15",["은행","민간"]],
  ["한국은행","금융통계","예금통계","65%","/api/v1/deposit","2023-04-10","2024-06-12","2024-06-18",["은행","민간"]],
  ["한국은행","금융통계","예금통계","99%","/api/v1/deposit","2024-06-01","2024-06-10","2024-06-05",["은행","민간"]],
  ["통계청","금융통계","예금통계","69%","/api/v1/deposit","2022-11-10","2024-05-20","2024-06-05",["은행","민간"]],
  ["금융감독원","금융통계","예금통계","66%","/api/v1/fss/deposit","2023-03-15","2024-06-15","2024-06-20",["은행","민간"]],
  ["국민은행","금융통계","예금통계","71%","/api/v1/kb/deposit","2023-02-20","2024-06-10","2024-06-15",["은행","민간"]],
  ["한국은행","금융통계","예금통계","63%","/api/v1/deposit","2023-04-10","2024-06-12","2024-06-18",["은행","민간"]],
];

const ListBank = () => {
  return (
    <div className="bank-wrap">
      <div className="table-card">
        <table className="bank-table">
          <thead>
            <tr>
              <td className="bank-header">일련번호</td>
              <th>발행기관</th>
              <th>카탈로그</th>
              <th>데이터셋</th>
              <th>정합성</th>
              <th>API URL</th>
              <th>최초생성일자</th>
              <th>최종업데이트일자</th>
              <th>API 발행일자</th>
              <th className="w-tags">데이터분류태그</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{r[0]}</td>
                <td>{r[1]}</td>
                <td>{r[2]}</td>
                <td>{r[3]}</td>
                <td>{r[4]}</td>
                <td>{r[5]}</td>
                <td>{r[6]}</td>
                <td>{r[7]}</td>
                <td>
                  {r[8].map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 푸터(시각만): 결과/페이지당/페이지네이션 */}
        <div className="table-footer">
          <div className="result">1 - 10 / 13개 결과</div>
          <div className="pagesize">
            <span>페이지 당</span>
            <div className="select-like">
              10 <span className="caret">▾</span>
            </div>
          </div>
          <div className="pagination">
            <button className="pagebtn active">1</button>
            <button className="pagebtn">2</button>
            <button className="pagebtn">›</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListBank;
