---
permalink: /
title: "Fengwei Teng | Homepage - AI Researcher in NLP & Large Language Models"
description: "Fengwei Teng's Personal Homepage. AI researcher specializing in Natural Language Processing and Large Language Models, with research focus on LLM test-time scaling, reasoning frameworks, and agentic workflows."
author_profile: true
last_modified_at: 2026-12-22
redirect_from: 
  - /about/
  - /about.html
layout: default
---

<style>
.badge {
    display: inline-block;
    padding: 4px 8px;
    margin: 0 4px;
    border-radius: 4px;
    font-size: 0.9em;
    font-weight: bold;
    color: white;
}

.badge-iclr {
    background-color: #e74c3c;
}

.badge-arxiv {
    background-color: #3498db;
}

.badge-neurips {
    background-color: #8e44ad;
}

#scroll [data-github-stars] {
    display: inline-flex;
}

#scroll [data-github-stars]:has(.github-stars-count:empty) {
    display: none;
}
</style>

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>
Hello👋, here is a person who stumbled into the field of AI by accident and still hasn't left. He is a PhD student in Computer Science at UC Davis. He graduated from the Gaoling School of Artificial Intelligence at Renmin University of China with a bachelor's degree.

He's a human with a love of language and a way with words. Naturally, he's always been curious about how to make LLMs better. How we go about that has changed over the years, and so has he.

# 📝 Selected Publications

<div class='paper-box' id='scroll'><div class='paper-box-image'><div><a href="images/scroll.png"><img src="images/scroll.png" alt="Figure 2 from SCRoll showing upstream sampling, downstream sampling and prefix cache reuse" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

**[EMNLP 2026]** Skip-Connected Rollouts for Mid-Trajectory Rewards in GRPO \[[paper](https://aclanthology.org/2026.findings-emnlp.934/)\]\[[code](https://github.com/qixucen/SCRoll)\]<span data-github-stars="qixucen/SCRoll" style="align-items: stretch; vertical-align: middle; height: 20px; font-size: 11px; line-height: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-weight: 600;"><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-right: none; border-radius: 6px 0 0 6px;"><img src="https://github.githubassets.com/favicons/favicon.svg" alt="" style="height:14px;width:14px;vertical-align:middle;margin-right:4px">Stars</span><span class="github-stars-count" style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-radius: 0 6px 6px 0;"></span></span>

**Fengwei Teng**, Jinyi Bai, Xinhao Yao, Demi Wang, Jiahao Zhao, Zhijiang Guo

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/aot.png' alt="sym" width="80%"></div></div>
<div class='paper-box-text' markdown="1">

<img src="images/neurips.png" alt="NeurIPS" style="height: 1.1em; vertical-align: middle; margin-right: 0.25em;"> **[NeurIPS 2025]** Atom of Thoughts for Markov LLM Test-Time Scaling \[[paper](https://arxiv.org/abs/2502.12018)\]\[[code](https://github.com/qixucen/atom)\]<span data-github-stars="qixucen/atom" style="display: inline-flex; align-items: stretch; vertical-align: middle; height: 20px; font-size: 11px; line-height: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-weight: 600;"><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-right: none; border-radius: 6px 0 0 6px;"><img src="https://github.githubassets.com/favicons/favicon.svg" alt="" style="height:14px;width:14px;vertical-align:middle;margin-right:4px">Stars</span><span class="github-stars-count" style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-radius: 0 6px 6px 0;">···</span></span>\[[post](https://x.com/didiforx/status/1895902471635288252)\]<span style="display: inline-flex; align-items: stretch; vertical-align: middle; height: 20px; font-size: 11px; line-height: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-weight: 600;"><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-right: none; border-radius: 6px 0 0 6px;">𝕏 Views</span><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-radius: 0 6px 6px 0;">390K+</span></span>\[[report](https://mp.weixin.qq.com/s/UPMC6aQ1zHtpHO4FL1eVdA)\] (机器之心)

**Fengwei Teng**, Quan Shi, Zhaoyang Yu, Jiayi Zhang, Yuyu Luo, Chenglin Wu, Zhijiang Guo

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/aflow.png?v=2' alt="sym" width="80%"></div></div>
<div class='paper-box-text' markdown="1">

<img src="images/iclr.png" alt="ICLR" style="height: 1.1em; vertical-align: middle; margin-right: 0.25em;"> **[ICLR 2025 Oral (1.8%)]** AFlow: Automating Agentic Workflow Generation \[[paper](https://arxiv.org/abs/2410.10762)\]\[[code](https://github.com/FoundationAgents/AFlow)\]<span data-github-stars="FoundationAgents/AFlow" style="display: inline-flex; align-items: stretch; vertical-align: middle; height: 20px; font-size: 11px; line-height: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-weight: 600;"><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-right: none; border-radius: 6px 0 0 6px;"><img src="https://github.githubassets.com/favicons/favicon.svg" alt="" style="height:14px;width:14px;vertical-align:middle;margin-right:4px">Stars</span><span class="github-stars-count" style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-radius: 0 6px 6px 0;">···</span></span>\[[report](https://mp.weixin.qq.com/s/5YpPFYIpuCkSf0sJp0_RnQ)\] (机器之心)

Jiayi Zhang, Jinyu Xiang, Zhaoyang Yu, **Fengwei Teng**, Xionghui Chen, Jiaqi Chen, Mingchen Zhuge, Xin Cheng, Sirui Hong, Jinlin Wang, Bang Liu, Yuyu Luo, Chenglin Wu

</div>
</div>

# 🎖 Honors and Awards

- *2024.06* Alibaba Global Mathematics Competition AI Challenge - Third Place Award🥉 (3rd out of 563 teams) ($2000)
\[[code](https://github.com/didiforgithub/MetaGPT-MathAI)\]<span data-github-stars="didiforgithub/MetaGPT-MathAI" style="display: inline-flex; align-items: stretch; vertical-align: middle; height: 20px; font-size: 11px; line-height: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-weight: 600;"><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-right: none; border-radius: 6px 0 0 6px;"><img src="https://github.githubassets.com/favicons/favicon.svg" alt="" style="height:14px;width:14px;vertical-align:middle;margin-right:4px">Stars</span><span class="github-stars-count" style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-radius: 0 6px 6px 0;">···</span></span>
- *2023.12* Baidu & FounderPark AGI Hackathon - Second Place Award🥈 (¥10000)
\[[code](https://github.com/didiforgithub/Prompt-Navigator)\]<span data-github-stars="didiforgithub/Prompt-Navigator" style="display: inline-flex; align-items: stretch; vertical-align: middle; height: 20px; font-size: 11px; line-height: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-weight: 600;"><span style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-right: none; border-radius: 6px 0 0 6px;"><img src="https://github.githubassets.com/favicons/favicon.svg" alt="" style="height:14px;width:14px;vertical-align:middle;margin-right:4px">Stars</span><span class="github-stars-count" style="display: inline-flex; align-items: center; padding: 0 6px; background: #f6f8fa; color: #24292f; border: 1px solid #d0d7de; border-radius: 0 6px 6px 0;">···</span></span>


# 📖 Educations

- *2026–present* PhD in Computer Science, University of California, Davis <span style="float: right;">Davis, CA, USA</span>
- *2020.09 - 2024.06* B. Eng in Artificial, Renmin University of China, Gaoling School of Artificial Intelligence <span style="float: right;">Beijing, China</span>
  - Graduation thesis recommendation

# 💬 Invited Talks

## Atom of Thoughts for Markov LLM Test-Time Scaling

- *2025.06* Invited Talk at [BAAI 2025](https://2025.baai.ac.cn/), [Beijing Academy of Artificial Intelligence](https://www.baai.ac.cn/)

- *2025.04* Invited Talk at HKUST(GZ) LLM Seminar, hosted by [Prof. Zhijiang Guo](https://cartus.github.io/)

- *2025.03* Invited Talk at HKUST NLP Group, hosted by [Prof. Junxian He](https://jxhe.github.io/)

- *2025.03* Invited Talk at Monash Medical AI Group (MMAI), hosted by [Dr. Lie Ju](https://mmai.group/peoples/julie/)

# 📅 Internships

- *2023.09 - 2024.01* Kwai Technology
  - Research Focus: LLM-based Agents; Advanced Data Analysis
- *2023.05 - 2023.07* Deep Space Symphony
  - Research Focus: Music-Driven Motion Diffusion; Controllable Generation
