
/* 情景区·文化地图 阿根廷试点 v104.46 · v105.52 领分链路修复（桥白名单+失败补发） · v105.54 显示对齐（计数刷新+补发提示） · v105.56 显示二修（首屏计数防闪0+收入组同源同步） */
(function(){
var SA_PATHS=["M195.3,593.8 L198.4,597.9 L202.4,604.5 L212.8,609.8 L224.1,612.0 L220.4,616.4 L212.8,616.8 L208.7,613.7 L203.9,613.5 L195.3,613.5 L195.3,593.8 Z M283.6,396.1 L281.6,403.1 L279.4,412.2 L279.5,421.0 L277.8,422.9 L277.1,428.6 L276.6,433.2 L286.8,440.8 L285.7,446.9 L290.7,450.7 L290.3,455.0 L282.6,466.3 L270.7,471.1 L254.6,472.9 L245.8,472.0 L247.5,477.3 L245.8,483.9 L247.3,488.3 L242.5,491.4 L234.3,492.6 L226.6,489.4 L223.5,491.7 L224.6,500.5 L230.0,503.1 L234.4,500.4 L236.8,504.9 L229.4,507.7 L223.0,513.2 L221.8,522.0 L219.9,526.8 L212.3,526.8 L206.1,531.3 L203.8,537.9 L211.6,544.4 L219.3,546.2 L216.5,554.1 L207.1,559.0 L201.8,569.4 L194.5,572.8 L191.2,577.0 L193.8,586.1 L199.1,591.2 L195.8,590.8 L188.3,589.4 L169.0,588.2 L165.7,583.1 L165.8,576.5 L160.5,577.1 L157.6,573.9 L157.0,564.5 L163.1,560.6 L165.6,555.0 L164.7,550.6 L169.0,543.1 L171.9,531.4 L171.0,526.2 L174.5,524.5 L173.7,521.2 L169.9,519.4 L172.6,515.7 L169.0,512.4 L167.1,502.2 L170.3,500.4 L169.0,489.7 L170.8,480.7 L173.0,472.8 L177.8,469.6 L175.4,461.0 L175.3,452.9 L181.4,447.1 L181.2,439.8 L185.8,431.2 L185.8,423.0 L183.7,421.4 L180.1,406.2 L185.0,397.1 L184.2,388.6 L187.0,380.6 L192.3,372.3 L198.0,366.8 L195.6,363.4 L197.3,360.5 L197.0,345.8 L205.8,341.5 L208.5,332.3 L207.5,330.1 L214.2,322.2 L224.7,324.3 L229.4,330.7 L232.6,323.6 L241.7,323.9 L243.0,325.8 L257.8,340.2 L264.3,341.6 L274.1,348.1 L282.4,351.5 L283.5,355.4 L275.6,368.8 L283.7,371.2 L292.7,372.6 L299.1,371.1 L306.4,364.4 L307.6,356.6 L311.6,354.9 L315.6,360.0 L315.5,367.1 L308.7,371.9 L303.3,375.5 L294.3,384.1 L283.6,396.1 Z", "M195.3,593.8 L195.3,613.5 L203.9,613.5 L208.7,613.7 L206.1,617.3 L199.1,620.0 L195.3,619.7 L190.5,619.0 L184.7,616.4 L176.2,615.1 L166.2,610.2 L158.0,605.4 L146.9,595.5 L153.6,597.4 L164.8,603.3 L175.5,606.4 L179.6,602.4 L182.2,596.4 L189.6,592.7 L195.3,593.8 Z M187.6,284.7 L191.5,290.7 L192.6,297.0 L196.8,300.8 L194.3,309.3 L198.6,319.2 L201.7,331.3 L207.5,330.1 L208.5,332.3 L205.8,341.5 L197.0,345.8 L197.3,360.5 L195.6,363.4 L198.0,366.8 L192.3,372.3 L187.0,380.6 L184.2,388.6 L185.0,397.1 L180.1,406.2 L183.7,421.4 L185.8,423.0 L185.8,431.2 L181.2,439.8 L181.4,447.1 L175.3,452.9 L175.4,461.0 L177.8,469.6 L173.0,472.8 L170.8,480.7 L169.0,489.7 L170.3,500.4 L167.1,502.2 L169.0,512.4 L172.6,515.7 L169.9,519.4 L173.7,521.2 L174.5,524.5 L171.0,526.2 L171.9,531.4 L169.0,543.1 L164.7,550.6 L165.6,555.0 L163.1,560.6 L157.0,564.5 L157.6,573.9 L160.5,577.1 L165.8,576.5 L165.7,583.1 L169.0,588.2 L188.3,589.4 L195.8,590.8 L188.6,590.7 L184.7,592.9 L177.5,596.1 L176.2,604.3 L172.9,604.5 L163.8,601.7 L154.6,595.5 L154.6,595.5 L144.6,590.5 L142.1,584.9 L144.4,579.7 L140.4,573.9 L139.3,558.8 L142.8,550.3 L151.2,543.5 L139.0,541.0 L146.7,533.2 L149.4,518.5 L158.3,521.6 L162.5,503.4 L157.2,501.0 L154.6,512.0 L149.6,510.8 L152.1,498.2 L154.9,481.8 L158.5,475.8 L156.2,467.2 L155.5,457.3 L158.9,457.0 L163.9,442.7 L169.4,428.6 L172.8,415.5 L170.9,402.3 L173.3,395.0 L172.4,384.1 L177.0,373.4 L178.5,356.3 L181.1,338.0 L183.6,318.3 L183.0,303.9 L181.4,291.4 L185.5,289.2 L187.6,284.7 Z", "M254.9,586.8 L264.5,581.5 L271.4,583.7 L276.2,580.2 L282.6,584.2 L280.1,587.3 L269.3,589.9 L265.7,586.8 L258.9,590.8 L254.9,586.8 Z", "M283.6,396.1 L288.8,395.1 L296.8,402.0 L299.8,401.7 L308.1,407.4 L314.3,412.2 L319.0,418.2 L315.4,422.4 L317.7,427.4 L314.2,432.9 L305.1,437.8 L299.2,436.1 L294.9,437.0 L287.5,433.2 L282.0,433.5 L277.1,428.6 L277.8,422.9 L279.5,421.0 L279.4,412.2 L281.6,403.1 L283.6,396.1 Z", "M317.7,427.4 L315.4,422.4 L319.0,418.2 L314.3,412.2 L308.1,407.4 L299.8,401.7 L296.8,402.0 L288.8,395.1 L283.6,396.1 L294.3,384.1 L303.3,375.5 L308.7,371.9 L315.5,367.1 L315.6,360.0 L311.6,354.9 L307.6,356.6 L309.2,351.5 L310.3,346.3 L310.3,341.5 L307.4,339.9 L304.4,341.3 L301.4,340.9 L300.4,337.5 L299.7,329.4 L298.2,326.8 L292.8,324.4 L289.5,326.1 L281.1,324.4 L281.6,312.5 L279.2,307.6 L281.7,305.7 L280.9,300.7 L283.2,296.9 L284.6,289.9 L282.7,284.4 L278.3,281.9 L277.5,278.5 L278.6,273.4 L263.2,273.0 L260.2,262.7 L262.5,262.6 L262.4,258.8 L260.8,256.2 L260.5,251.1 L255.8,248.5 L250.8,248.6 L247.5,246.0 L242.1,244.3 L238.9,241.0 L229.9,239.5 L221.2,231.6 L221.8,225.7 L220.9,222.3 L221.7,215.7 L211.2,217.2 L207.0,220.5 L200.0,224.1 L198.2,226.8 L194.0,227.0 L188.1,226.2 L183.6,227.7 L179.9,226.7 L180.4,213.3 L173.9,218.5 L166.8,218.3 L163.8,213.6 L158.5,213.1 L160.1,209.3 L155.7,203.9 L152.3,196.0 L154.4,194.4 L154.4,190.7 L159.3,188.1 L158.5,183.4 L160.6,180.3 L161.1,176.2 L170.3,170.2 L176.9,168.5 L178.0,167.1 L185.2,167.6 L188.8,143.4 L189.0,139.6 L187.7,134.5 L184.2,131.3 L184.2,124.9 L188.7,123.4 L190.3,124.3 L190.6,121.0 L185.9,120.1 L185.8,114.5 L201.4,114.7 L204.0,111.7 L206.3,114.5 L207.9,119.7 L209.4,118.6 L213.8,123.3 L220.0,122.7 L221.6,120.0 L227.5,117.9 L230.8,116.5 L231.8,112.8 L237.5,110.3 L237.1,108.4 L230.2,107.6 L229.2,102.1 L229.5,96.2 L225.9,93.9 L227.4,93.1 L233.3,94.2 L239.7,96.4 L242.1,94.3 L247.8,93.0 L256.7,89.7 L259.7,86.3 L258.6,83.8 L262.8,83.4 L264.7,85.5 L263.7,89.3 L266.4,90.7 L268.3,94.8 L266.0,97.9 L264.7,105.4 L266.8,109.8 L267.3,113.9 L272.3,118.0 L276.3,118.5 L277.1,116.8 L279.6,116.4 L283.3,114.8 L285.9,112.5 L290.3,113.2 L292.3,112.9 L296.6,113.6 L297.4,111.8 L296.0,110.1 L296.8,107.5 L300.1,108.3 L303.8,107.4 L308.4,109.3 L312.0,111.1 L314.4,108.7 L316.2,109.1 L317.3,111.6 L321.2,110.9 L324.2,107.6 L326.7,101.1 L331.4,93.0 L334.1,92.6 L336.2,97.5 L340.6,112.9 L344.9,114.4 L345.2,120.4 L339.1,127.7 L341.6,130.4 L355.8,131.7 L356.1,140.6 L362.2,134.8 L372.2,138.0 L385.6,143.3 L389.5,148.5 L388.2,153.4 L397.5,150.7 L413.1,155.3 L425.1,155.0 L437.0,162.3 L447.2,172.2 L453.4,174.7 L460.2,175.1 L463.2,177.8 L465.9,189.1 L467.2,194.4 L464.0,209.0 L459.9,214.7 L448.6,227.0 L443.5,237.0 L437.6,244.6 L435.6,244.8 L433.4,251.3 L433.9,267.8 L431.6,281.4 L430.8,287.2 L428.2,290.7 L426.9,302.5 L418.7,314.0 L417.4,323.1 L410.9,326.9 L409.0,332.2 L400.2,332.2 L387.6,335.6 L382.0,339.5 L373.0,342.1 L363.6,349.1 L356.8,357.8 L355.6,364.4 L357.0,369.3 L355.5,378.2 L353.7,382.5 L348.0,387.3 L339.1,402.9 L332.1,409.9 L326.7,414.0 L323.0,422.4 L317.7,427.4 Z", "M188.1,226.2 L194.0,227.0 L198.2,226.8 L200.0,224.1 L207.0,220.5 L211.2,217.2 L221.7,215.7 L220.9,222.3 L221.8,225.7 L221.2,231.6 L229.9,239.5 L238.9,241.0 L242.1,244.3 L247.5,246.0 L250.8,248.6 L255.8,248.5 L260.5,251.1 L260.8,256.2 L262.4,258.8 L262.5,262.6 L260.2,262.7 L263.2,273.0 L278.6,273.4 L277.5,278.5 L278.3,281.9 L282.7,284.4 L284.6,289.9 L283.2,296.9 L280.9,300.7 L281.7,305.7 L279.2,307.6 L279.1,304.8 L271.6,300.3 L264.2,300.2 L250.2,302.8 L246.4,310.5 L246.2,315.3 L243.0,325.8 L241.7,323.9 L232.6,323.6 L229.4,330.7 L224.7,324.3 L214.2,322.2 L207.5,330.1 L201.7,331.3 L198.6,319.2 L194.3,309.3 L196.8,300.8 L192.6,297.0 L191.5,290.7 L187.6,284.7 L192.7,275.2 L189.2,267.7 L191.1,264.8 L189.6,261.5 L192.7,257.1 L192.9,249.6 L193.3,243.4 L195.0,240.4 L188.1,226.2 Z", "M185.2,167.6 L178.0,167.1 L176.9,168.5 L170.3,170.2 L161.1,176.2 L160.6,180.3 L158.5,183.4 L159.3,188.1 L154.4,190.7 L154.4,194.4 L152.3,196.0 L155.7,203.9 L160.1,209.3 L158.5,213.1 L163.8,213.6 L166.8,218.3 L173.9,218.5 L180.4,213.3 L179.9,226.7 L183.6,227.7 L188.1,226.2 L195.0,240.4 L193.3,243.4 L192.9,249.6 L192.7,257.1 L189.6,261.5 L191.1,264.8 L189.2,267.7 L192.7,275.2 L187.6,284.7 L185.5,289.2 L181.4,291.4 L173.3,286.4 L172.6,282.8 L156.7,273.9 L142.3,264.3 L136.1,258.8 L132.8,251.5 L134.1,249.0 L127.4,237.4 L119.4,221.2 L111.8,203.6 L108.6,199.6 L106.0,193.1 L99.8,187.3 L94.1,183.8 L96.7,179.8 L92.8,171.4 L95.3,165.3 L101.7,159.7 L102.7,163.4 L100.4,165.5 L100.6,168.7 L103.9,168.0 L107.1,168.9 L110.5,173.4 L115.0,169.8 L116.6,163.8 L121.5,156.1 L131.1,152.7 L139.8,143.4 L142.3,137.7 L141.3,131.0 L143.3,130.2 L148.7,134.3 L151.3,138.5 L154.9,140.8 L159.7,150.0 L165.7,151.1 L170.1,148.8 L173.0,150.3 L177.8,149.6 L184.0,153.7 L178.8,162.7 L181.1,162.9 L185.2,167.6 Z", "M209.4,118.6 L207.9,119.7 L206.3,114.5 L204.0,111.7 L201.4,114.7 L185.8,114.5 L185.9,120.1 L190.6,121.0 L190.3,124.3 L188.7,123.4 L184.2,124.9 L184.2,131.3 L187.7,134.5 L189.0,139.6 L188.8,143.4 L185.2,167.6 L181.1,162.9 L178.8,162.7 L184.0,153.7 L177.8,149.6 L173.0,150.3 L170.1,148.8 L165.7,151.1 L159.7,150.0 L154.9,140.8 L151.3,138.5 L148.7,134.3 L143.3,130.2 L141.3,131.0 L137.8,128.9 L133.8,126.0 L131.6,127.4 L124.8,126.2 L122.8,122.4 L121.3,122.5 L113.3,117.5 L112.2,114.7 L115.2,114.1 L114.8,109.7 L116.7,106.5 L120.7,105.9 L124.0,100.3 L127.1,95.7 L124.2,93.6 L125.7,88.5 L123.9,80.4 L125.6,78.1 L124.3,70.7 L121.1,66.0 L122.1,61.7 L124.7,62.3 L126.2,59.7 L124.3,54.5 L125.3,53.2 L129.5,53.5 L135.5,47.3 L138.8,46.4 L138.9,43.5 L140.4,36.0 L145.0,31.9 L150.0,31.8 L150.7,29.9 L157.0,30.7 L163.2,26.2 L166.4,24.2 L170.3,20.0 L173.1,20.5 L175.2,22.9 L173.7,25.8 L168.5,27.3 L166.5,31.7 L163.4,34.2 L161.0,37.5 L160.0,43.8 L157.8,49.0 L161.9,49.6 L163.0,53.6 L164.7,55.6 L165.4,59.1 L164.4,62.4 L164.7,64.2 L166.7,64.9 L168.6,68.0 L178.9,67.2 L183.6,68.3 L189.2,75.9 L192.4,74.9 L198.2,75.4 L202.8,74.4 L205.6,75.9 L204.2,80.7 L202.4,83.6 L201.8,89.9 L203.4,95.8 L205.7,98.4 L206.0,100.4 L201.9,104.8 L204.8,106.7 L206.9,109.8 L209.4,118.6 Z", "M258.6,83.8 L259.7,86.3 L256.7,89.7 L247.8,93.0 L242.1,94.3 L239.7,96.4 L233.3,94.2 L227.4,93.1 L225.9,93.9 L229.5,96.2 L229.2,102.1 L230.2,107.6 L237.1,108.4 L237.5,110.3 L231.8,112.8 L230.8,116.5 L227.5,117.9 L221.6,120.0 L220.0,122.7 L213.8,123.3 L209.4,118.6 L206.9,109.8 L204.8,106.7 L201.9,104.8 L206.0,100.4 L205.7,98.4 L203.4,95.8 L201.8,89.9 L202.4,83.6 L204.2,80.7 L205.6,75.9 L202.8,74.4 L198.2,75.4 L192.4,74.9 L189.2,75.9 L183.6,68.3 L178.9,67.2 L168.6,68.0 L166.7,64.9 L164.7,64.2 L164.4,62.4 L165.4,59.1 L164.7,55.6 L163.0,53.6 L161.9,49.6 L157.8,49.0 L160.0,43.8 L161.0,37.5 L163.4,34.2 L166.5,31.7 L168.5,27.3 L173.7,25.8 L173.4,27.9 L168.7,28.9 L171.4,32.9 L171.2,37.6 L167.7,42.7 L170.7,49.7 L174.2,49.1 L176.0,42.7 L173.5,39.6 L173.1,32.9 L183.1,29.4 L181.9,25.2 L184.7,22.4 L187.6,28.6 L193.3,28.8 L198.5,33.7 L198.8,36.6 L206.0,36.7 L214.6,35.8 L219.2,39.7 L225.3,40.8 L229.8,38.1 L229.9,35.8 L239.8,35.3 L249.5,35.2 L242.6,37.8 L245.4,41.9 L251.8,42.6 L257.9,46.9 L259.1,54.0 L263.3,53.8 L266.5,55.9 L260.1,61.1 L259.4,64.3 L262.1,67.6 L260.1,69.2 L255.2,70.6 L255.4,74.7 L253.2,77.1 L258.6,83.8 Z", "M292.3,112.9 L290.3,113.2 L285.9,112.5 L283.3,114.8 L279.6,116.4 L277.1,116.8 L276.3,118.5 L272.3,118.0 L267.3,113.9 L266.8,109.8 L264.7,105.4 L266.0,97.9 L268.3,94.8 L266.4,90.7 L263.7,89.3 L264.7,85.5 L262.8,83.4 L258.6,83.8 L253.2,77.1 L255.4,74.7 L255.2,70.6 L260.1,69.2 L262.1,67.6 L259.4,64.3 L260.1,61.1 L266.5,55.9 L271.7,59.1 L276.7,64.9 L276.9,69.4 L279.9,69.6 L284.2,73.9 L287.4,77.0 L286.1,84.9 L281.2,87.2 L281.7,89.3 L280.2,93.9 L283.7,100.3 L286.3,100.3 L287.4,105.2 L292.3,112.9 Z", "M308.4,109.3 L303.8,107.4 L300.1,108.3 L296.8,107.5 L296.0,110.1 L297.4,111.8 L296.6,113.6 L292.3,112.9 L287.4,105.2 L286.3,100.3 L283.7,100.3 L280.2,93.9 L281.7,89.3 L281.2,87.2 L286.1,84.9 L287.4,77.0 L297.0,78.8 L297.9,77.2 L304.3,76.5 L313.0,78.9 L308.8,86.5 L309.4,92.5 L312.6,97.7 L311.2,101.5 L310.5,105.6 L308.4,109.3 Z", "M141.3,131.0 L142.3,137.7 L139.8,143.4 L131.1,152.7 L121.5,156.1 L116.6,163.8 L115.0,169.8 L110.5,173.4 L107.1,168.9 L103.9,168.0 L100.6,168.7 L100.4,165.5 L102.7,163.4 L101.7,159.7 L106.0,153.1 L104.2,149.2 L101.2,153.3 L96.3,149.5 L98.0,147.0 L96.6,139.0 L99.4,137.7 L100.9,132.2 L104.0,126.5 L103.4,122.9 L107.8,121.0 L113.3,117.5 L121.3,122.5 L122.8,122.4 L124.8,126.2 L131.6,127.4 L133.8,126.0 L137.8,128.9 L141.3,131.0 Z", "M279.2,307.6 L281.6,312.5 L281.1,324.4 L289.5,326.1 L292.8,324.4 L298.2,326.8 L299.7,329.4 L300.4,337.5 L301.4,340.9 L304.4,341.3 L307.4,339.9 L310.3,341.5 L310.3,346.3 L309.2,351.5 L307.6,356.6 L306.4,364.4 L299.1,371.1 L292.7,372.6 L283.7,371.2 L275.6,368.8 L283.5,355.4 L282.4,351.5 L274.1,348.1 L264.3,341.6 L257.8,340.2 L243.0,325.8 L246.2,315.3 L246.4,310.5 L250.2,302.8 L264.2,300.2 L271.6,300.3 L279.1,304.8 L279.2,307.6 Z"];
var ARG_PATH="M195.3,593.8 L198.4,597.9 L202.4,604.5 L212.8,609.8 L224.1,612.0 L220.4,616.4 L212.8,616.8 L208.7,613.7 L203.9,613.5 L195.3,613.5 L195.3,593.8 Z M283.6,396.1 L281.6,403.1 L279.4,412.2 L279.5,421.0 L277.8,422.9 L277.1,428.6 L276.6,433.2 L286.8,440.8 L285.7,446.9 L290.7,450.7 L290.3,455.0 L282.6,466.3 L270.7,471.1 L254.6,472.9 L245.8,472.0 L247.5,477.3 L245.8,483.9 L247.3,488.3 L242.5,491.4 L234.3,492.6 L226.6,489.4 L223.5,491.7 L224.6,500.5 L230.0,503.1 L234.4,500.4 L236.8,504.9 L229.4,507.7 L223.0,513.2 L221.8,522.0 L219.9,526.8 L212.3,526.8 L206.1,531.3 L203.8,537.9 L211.6,544.4 L219.3,546.2 L216.5,554.1 L207.1,559.0 L201.8,569.4 L194.5,572.8 L191.2,577.0 L193.8,586.1 L199.1,591.2 L195.8,590.8 L188.3,589.4 L169.0,588.2 L165.7,583.1 L165.8,576.5 L160.5,577.1 L157.6,573.9 L157.0,564.5 L163.1,560.6 L165.6,555.0 L164.7,550.6 L169.0,543.1 L171.9,531.4 L171.0,526.2 L174.5,524.5 L173.7,521.2 L169.9,519.4 L172.6,515.7 L169.0,512.4 L167.1,502.2 L170.3,500.4 L169.0,489.7 L170.8,480.7 L173.0,472.8 L177.8,469.6 L175.4,461.0 L175.3,452.9 L181.4,447.1 L181.2,439.8 L185.8,431.2 L185.8,423.0 L183.7,421.4 L180.1,406.2 L185.0,397.1 L184.2,388.6 L187.0,380.6 L192.3,372.3 L198.0,366.8 L195.6,363.4 L197.3,360.5 L197.0,345.8 L205.8,341.5 L208.5,332.3 L207.5,330.1 L214.2,322.2 L224.7,324.3 L229.4,330.7 L232.6,323.6 L241.7,323.9 L243.0,325.8 L257.8,340.2 L264.3,341.6 L274.1,348.1 L282.4,351.5 L283.5,355.4 L275.6,368.8 L283.7,371.2 L292.7,372.6 L299.1,371.1 L306.4,364.4 L307.6,356.6 L311.6,354.9 L315.6,360.0 L315.5,367.1 L308.7,371.9 L303.3,375.5 L294.3,384.1 L283.6,396.1 Z";
var CITIES=[
{id:'buenos',name:'Buenos Aires',zh:'布宜诺斯艾利斯',icon:'⭐',x:69.7,y:39.6,theme:'Tango y barrios',themeZh:'探戈与街区',img:'city-buenos-a.jpg',imgs:['city-buenos-a.jpg','city-buenos-b.jpg'],intro:'La capital porteña: calles de colores en La Boca, cafés antiguos y tango en cada esquina.',introZh:'首都：博卡区彩色街道、老咖啡馆、街角探戈。',vocab:[['el barrio','街区'],['porteño','布市的'],['la milonga','探戈舞会'],['el obelisco','方尖碑'],['la esquina','街角']],phrases:['¿Dónde se puede bailar tango en San Telmo?','¿Cómo llego a Caminito?','Tomemos un mate en la plaza.'],q:['El tango nació en…',['los barrios del puerto','las montañas','el desierto'],0]},
{id:'rosario',name:'Rosario',zh:'罗萨里奥',icon:'🌉',x:61.0,y:35.2,theme:'Río y bandera',themeZh:'河与国旗',img:'city-rosario-a.jpg',imgs:['city-rosario-a.jpg','city-rosario-b.jpg'],intro:'A orillas del río Paraná, con el Monumento a la Bandera y una costanera para caminar.',introZh:'巴拉那河畔，国旗纪念碑与滨河步道。',vocab:[['la bandera','国旗'],['el monumento','纪念碑'],['la costanera','滨河步道'],['el río','河'],['natal','出生的']],phrases:['El monumento está cerca del río.','Caminamos por la costanera al atardecer.','¿Dónde nació el Che Guevara?'],q:['Rosario está junto al río…',['Paraná','Amazonas','Nilo'],0]},
{id:'cordoba',name:'Córdoba',zh:'科尔多瓦',icon:'🎓',x:47.2,y:31.0,theme:'La Docta',themeZh:'大学城',img:'city-cordoba-a.jpg',imgs:['city-cordoba-a.jpg','city-cordoba-b.jpg'],intro:'Ciudad universitaria con la Manzana Jesuítica, Patrimonio de la Humanidad, y sierras cerca.',introZh:'大学城，耶稣会街区世界遗产，近山地。',vocab:[['la sierra','山地'],['la catedral','大教堂'],['el estudiante','学生'],['la tradición','传统'],['el cuarteto','本地乐风']],phrases:['¿Cómo llego a la Manzana Jesuítica?','Las sierras son perfectas para descansar.','Los estudiantes llenan la ciudad en marzo.'],q:['Córdoba es conocida como…',['La Docta','La ciudad del vino','El fin del mundo'],0]},
{id:'mendoza',name:'Mendoza',zh:'门多萨',icon:'🍇',x:29.1,y:35.0,theme:'Vino y Andes',themeZh:'葡萄酒与安第斯',img:'city-mendoza-a.jpg',imgs:['city-mendoza-a.jpg','city-mendoza-b.jpg'],intro:'Capital del vino: bodegas de malbec y el Aconcagua, la montaña más alta de América.',introZh:'葡萄酒之都，马尔贝克酒庄与美洲最高峰。',vocab:[['la bodega','酒庄'],['el viñedo','葡萄园'],['la vendimia','收获节'],['la cordillera','山脉'],['la cata','品鉴']],phrases:['¿A qué hora abre la bodega para la cata?','El Aconcagua es la montaña más alta de América.','En marzo celebramos la Fiesta de la Vendimia.'],q:['El Aconcagua es la montaña más…',['alta de América','baja de América','pequeña del mundo'],0]},
{id:'salta',name:'Salta',zh:'萨尔塔',icon:'🏜️',x:42.4,y:13.3,theme:'Salta la Linda',themeZh:'西北高原',img:'city-salta-a.jpg',imgs:['city-salta-a.jpg','city-salta-b.jpg'],intro:'Ciudad colonial, el Tren a las Nubes, montañas de colores y empanadas salteñas.',introZh:'殖民老城、云端列车、七色山与萨尔塔饺子。',vocab:[['la quebrada','峡谷'],['la llama','美洲驼'],['colonial','殖民时期的'],['sabroso','美味的'],['la peña','民俗酒馆']],phrases:['¿El tren a las nubes sale todos los días?','La montaña tiene siete colores.','Estas empanadas están sabrosas.'],q:['Estas empanadas ___ sabrosas.',['están','son de','hay'],0]},
{id:'iguazu',name:'Iguazú',zh:'伊瓜苏',icon:'💧',x:85.0,y:15.7,theme:'Cataratas y selva',themeZh:'瀑布与雨林',img:'city-iguazu-a.jpg',imgs:['city-iguazu-a.jpg','city-iguazu-b.jpg'],intro:'Unas 275 cascadas en la selva; la Garganta del Diablo es la más impresionante.',introZh:'雨林中约275个瀑布口，魔鬼喉最壮观。',vocab:[['la catarata','瀑布'],['la selva','雨林'],['la frontera','边界'],['el mirador','观景台'],['la niebla','雾']],phrases:['La Garganta del Diablo es impresionante.','¿Cuántos saltos tienen las cataratas?','¡Cuidado con los coatis, no les des comida!'],q:['Las cataratas tienen unos ___ saltos.',['275','25','5'],0]},
{id:'bariloche',name:'Bariloche',zh:'巴里洛切',icon:'🏔️',x:19.5,y:57.2,theme:'Lagos y nieve',themeZh:'湖区雪山',img:'city-bariloche-a.jpg',imgs:['city-bariloche-a.jpg','city-bariloche-b.jpg'],intro:'En la Patagonia: el lago Nahuel Huapi, nieve para esquiar y chocolate artesanal.',introZh:'巴塔哥尼亚湖区、滑雪与手工巧克力。',vocab:[['el lago','湖'],['la nieve','雪'],['esquiar','滑雪'],['el bosque','森林'],['artesanal','手工的']],phrases:['¿Podemos alquilar equipos para esquiar?','Este chocolate está delicioso.','El lago Nahuel Huapi es enorme.'],q:['Bariloche está en…',['la Patagonia','el Caribe','Europa'],0]},
{id:'ushuaia',name:'Ushuaia',zh:'乌斯怀亚',icon:'🧭',x:31.1,y:93.8,theme:'Fin del mundo',themeZh:'世界尽头',img:'city-ushuaia-a.jpg',imgs:['city-ushuaia-a.jpg','city-ushuaia-b.jpg'],intro:'La ciudad más austral del mundo, junto al Canal Beagle y su faro.',introZh:'世界最南城市，比格尔海峡与灯塔。',vocab:[['austral','最南的'],['el faro','灯塔'],['el canal','海峡'],['el fin del mundo','世界尽头'],['abrigarse','穿暖']],phrases:['Ushuaia es la ciudad más austral del mundo.','El faro está en el Canal Beagle.','Bienvenidos al fin del mundo.'],q:['Ushuaia es la ciudad más ___ del mundo.',['austral','alta','antigua'],0]}];
var S={view:'continent',city:'buenos',step:0,zh:false,known:{},said:{},answers:{}};
function load(){try{return JSON.parse(localStorage.getItem('animo_scene_arg_v1')||'{}')}catch(e){return{}}}
function saveP(p){try{localStorage.setItem('animo_scene_arg_v1',JSON.stringify(p))}catch(e){}}
function prog(){var p=load();p.done=p.done||{};p.claims=p.claims||[];p.unclaimed=p.unclaimed||{};return p}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function zh(t){return S.zh?' <span class="sc-zh">'+t+'</span>':''}
function scImg(file,alt){return '<img class="sc-img" loading="eager" decoding="async" src="assets/scene-argentina/'+file+'?v=sc3" alt="'+alt+'" onerror="window.__sceneImgErr(this)">'}
function scCarousel(c){var files=(c.imgs&&c.imgs.length?c.imgs:[c.img]);var h='<div class="sc-car" data-sc-car="1" data-idx="0" onmouseenter="this.dataset.pause=1" onmouseleave="this.dataset.pause=0">';
 files.forEach(function(f,i){h+='<img class="sc-img'+(i===0?' on':'')+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async" src="assets/scene-argentina/'+f+'?v=sc3" alt="'+esc(c.name)+' '+(i+1)+'" onerror="window.__sceneImgErr(this)">';});
 if(files.length>1){h+='<button type="button" class="sc-car-btn sc-car-prev" aria-label="Anterior" onclick="window.__sceneCarGo(this,-1)">‹</button><button type="button" class="sc-car-btn sc-car-next" aria-label="Siguiente" onclick="window.__sceneCarGo(this,1)">›</button><div class="sc-car-dots">'+files.map(function(f,i){return '<button type="button" class="sc-car-dot'+(i===0?' on':'')+'" aria-label="Foto '+(i+1)+'" onclick="window.__sceneCarSet(this,'+i+')"></button>'}).join('')+'</div>';}
 h+='</div>';try{setTimeout(window.__sceneCarInit,60)}catch(e){} return h;}
window.__sceneCarShow=function(box,idx){var imgs=box.querySelectorAll('.sc-img,.sc-slide'),dots=box.querySelectorAll('.sc-car-dot');if(!imgs.length)return;idx=((idx%imgs.length)+imgs.length)%imgs.length;box.dataset.idx=idx;imgs.forEach(function(im,i){im.classList.toggle('on',i===idx)});dots.forEach(function(d,i){d.classList.toggle('on',i===idx)});};
window.__sceneCarGo=function(btn,dir){var box=btn.closest('[data-sc-car]');if(box)window.__sceneCarShow(box,(+box.dataset.idx||0)+dir);};
window.__sceneCarSet=function(btn,idx){var box=btn.closest('[data-sc-car]');if(box)window.__sceneCarShow(box,idx);};
window.__sceneCarInit=function(){if(window.__sceneCarTimer)clearInterval(window.__sceneCarTimer);window.__sceneCarTimer=setInterval(function(){if(document.hidden)return;document.querySelectorAll('[data-sc-car]').forEach(function(box){if(box.dataset.pause==='1'||!box.isConnected)return;window.__sceneCarShow(box,(+box.dataset.idx||0)+1)});},4000);};

window.__sceneImgErr=function(el){var f=(el.getAttribute('src')||'').split('/').pop().split('?')[0];var step=+(el.dataset.fbk||0);el.dataset.fbk=step+1;if(step===0)el.src='https://siele-prod-d2g15w3ug65796f47-1462979427.tcloudbaseapp.com/assets/scene-argentina/'+f+'?v=sc3';else if(step===1)el.src='https://celina0503qq-lab.github.io/siele-workbench/assets/scene-argentina/'+f+'?v=sc3';else el.style.display='none';};
function unlocked(i){var p=prog();return i===0||!!p.done[CITIES[i-1].id]}
function litCount(){var p=prog();return CITIES.filter(function(c){return p.done[c.id]}).length}
function top(backLabel,backFn,crumbs){
 return '<div class="sc-top"><button class="sc-back" onclick="'+backFn+'">← Volver'+zh(backLabel)+'</button><nav class="sc-crumbs">'+crumbs+'</nav><span style="flex:1"></span><button class="sc-zhsw" onclick="window.__sceneZh()">中文<span class="sc-track'+(S.zh?' on':'')+'"></span></button></div>';
}
window.__sceneStampSize=function(btn,sz){try{localStorage.setItem('sc_stamp_size',sz)}catch(e){}var box=document.getElementById('scStickers');if(box)box.dataset.size=sz;var ctl=btn&&btn.parentNode;if(ctl)Array.prototype.forEach.call(ctl.children,function(b){b.classList.toggle('on',b===btn)});};
function stampHtml(c,lit,dup,un){
 var f=(c.imgs&&c.imgs[0])||c.img;
 return '<button type="button" class="sc-stamp'+(lit?' lit':'')+(dup?' sc-stamp-dup':'')+'"'+(dup?' tabindex="-1" aria-hidden="true"':' aria-label="'+esc(c.name)+'"')+' onclick="window.__sceneCity(\''+c.id+'\')">'
 +'<span class="sc-stamp-in"><span class="sc-stamp-ph"><img loading="lazy" decoding="async" src="assets/scene-argentina/'+f+'?v=sc3" alt="'+esc(c.name)+'" onerror="window.__sceneImgErr(this)">'
 +'<span class="sc-stamp-val">+2 ★</span>'+((lit||un)?'':'<span class="sc-stamp-lock">🔒</span>')+'</span>'
 +'<span class="sc-stamp-cap"><b>'+c.icon+' '+esc(c.name)+'</b><small>Argentina · '+esc(c.theme)+'</small></span></span>'
 +(lit?'<span class="sc-stamp-post">Ánimo<br>✓ lit</span>':'')+'</button>';
}
function stickerWall(){
 var p=prog(),n=litCount(),sz='m';try{sz=localStorage.getItem('sc_stamp_size')||'m'}catch(e){}if(['s','m','l'].indexOf(sz)<0)sz='m';
 var items=CITIES.map(function(c,i){return stampHtml(c,!!p.done[c.id],false,unlocked(i))}).join('');
 var dups=CITIES.map(function(c,i){return stampHtml(c,!!p.done[c.id],true,unlocked(i))}).join('');
 var ctl=['s','m','l'].map(function(k){return '<button type="button" class="'+(k===sz?'on':'')+'" onclick="window.__sceneStampSize(this,\''+k+'\')">'+({s:'小',m:'中',l:'大'}[k])+'</button>'}).join('');
 return '<div class="sc-wall"><div class="sc-wall-h">🧭 Progreso '+n+'/8'+zh('探索进度 · 八城邮票')+'<span class="sc-stamp-ctl" aria-label="邮票大小">'+ctl+'</span></div><div class="sc-bar"><i style="width:'+(n/8*100)+'%"></i></div>'
 +'<div class="sc-stickers" id="scStickers" data-size="'+sz+'"><div class="sc-stamp-rail"><div class="sc-stamp-track">'+items+dups+'</div></div></div></div>';
}
window.__sceneStampClose=function(){var o=document.getElementById('scSurprise');if(o)o.remove();document.removeEventListener('keydown',window.__sceneStampEsc);};
window.__sceneStampEsc=function(e){if(e.key==='Escape')window.__sceneStampClose();};
window.__sceneStampSurprise=function(id){
 var c=CITIES.filter(function(x){return x.id===id})[0];if(!c)return;
 window.__sceneStampClose();
 var n=litCount(),all=n>=8,f=(c.imgs&&c.imgs[0])||c.img;
 var d=new Date(),ds=d.getFullYear()+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+('0'+d.getDate()).slice(-2);
 var conf='';var cols=['#e8a8c8','#c9a8e8','#f2c879','#9fd8c9','#a8c8e8'];
 for(var i=0;i<26;i++){conf+='<i style="left:'+(4+Math.random()*92)+'%;background:'+cols[i%5]+';animation-delay:'+(Math.random()*.5)+'s"></i>'}
 var o=document.createElement('div');o.className='sc-surprise';o.id='scSurprise';
 o.innerHTML='<div class="sc-sur-card" role="dialog" aria-modal="true" aria-label="¡Sello conseguido!">'
 +'<div class="sc-sur-confetti">'+conf+'</div>'
 +'<button type="button" class="sc-sur-x" aria-label="Cerrar" onclick="window.__sceneStampClose()">✕</button>'
 +'<div class="sc-sur-kick">✉️ ¡SELLO CONSEGUIDO!'+zh('盖章啦')+'</div>'
 +'<h3>'+esc(c.name)+zh(c.zh)+'</h3>'
 +'<p class="sc-sur-sub">'+(all?'¡Argentina completa!'+zh('八城集齐，整国点亮'):'Punto iluminado · '+n+'/8'+zh('探索点点亮'))+'</p>'
 +'<div class="sc-sur-stamp"><span class="sc-stamp-in"><span class="sc-stamp-ph"><img src="assets/scene-argentina/'+f+'?v=sc3" alt="'+esc(c.name)+'" onerror="window.__sceneImgErr(this)"><span class="sc-stamp-val">+2 ★</span></span>'
 +'<span class="sc-stamp-cap"><b>'+c.icon+' '+esc(c.name)+'</b><small>Argentina · '+esc(c.theme)+'</small></span></span>'
 +'<span class="sc-sur-post">Ánimo<br>✓ '+ds+'<br>'+esc(c.name)+'</span></div>'
 +'<p class="sc-sur-pts">⭐ +2'+zh('积分')+(all?' · +4'+zh('整国奖励'):'')+'</p>'
 +'<p class="sc-sur-note">'+esc((function(){var t=String(window.__sceneClaimMsg||'').replace(/<[^>]*>/g,'').replace(/^[⭐\s]+/,'').trim();return t.length>3?t:'Sello guardado en tu progreso';})())+zh('邮票已盖章，收进你的探索进度墙')+'</p>'
 +'<div class="sc-sur-btns"><button type="button" class="sc-cta" onclick="window.__sceneStampClose()">¡Genial!'+zh('收下邮票')+'</button>'
 +'<button type="button" class="sc-sur-ghost" onclick="window.__sceneStampClose();window.__sceneView(\'country\')">Volver al mapa'+zh('返回地图')+'</button></div></div>';
 o.addEventListener('click',function(e){if(e.target===o)window.__sceneStampClose();});
 document.body.appendChild(o);
 document.addEventListener('keydown',window.__sceneStampEsc);
 var b=o.querySelector('.sc-cta');if(b)b.focus();
};
function cityTour(){
 var slides='',dots='',n=0;
 CITIES.forEach(function(c){(c.imgs||[c.img]).forEach(function(f){slides+='<div class="sc-slide'+(n===0?' on':'')+'" onclick="window.__sceneCity(\''+c.id+'\')"><img loading="'+(n===0?'eager':'lazy')+'" decoding="async" src="assets/scene-argentina/'+f+'?v=sc3" alt="'+esc(c.name)+'" onerror="window.__sceneImgErr(this)"><div class="sc-slide-shade"></div><div class="sc-slide-cap"><b>'+c.icon+' '+esc(c.name)+zh(c.zh)+'</b><span>'+esc(c.theme)+zh(c.themeZh)+' · Toca para explorar</span></div></div>';dots+='<button type="button" class="sc-car-dot'+(n===0?' on':'')+'" aria-label="'+esc(c.name)+' '+(n+1)+'" onclick="window.__sceneCarSet(this,'+n+')"></button>';n++;});});
 try{setTimeout(window.__sceneCarInit,60)}catch(e){}
 return '<div class="sc-card"><div class="sc-tour-h"><h3>📸 Ocho ciudades'+zh('八城巡游')+'</h3><small>16 fotos · toca una ciudad'+zh('点图进该城')+'</small></div><div class="sc-car sc-tour" data-sc-car="1" data-idx="0" onmouseenter="this.dataset.pause=1" onmouseleave="this.dataset.pause=0">'+slides+'<button type="button" class="sc-car-btn sc-car-prev" aria-label="Anterior" onclick="window.__sceneCarGo(this,-1)">‹</button><button type="button" class="sc-car-btn sc-car-next" aria-label="Siguiente" onclick="window.__sceneCarGo(this,1)">›</button><div class="sc-car-dots">'+dots+'</div></div></div>';
}
function continent(){
 var paths=SA_PATHS.map(function(d,i){return '<path d="'+d+'" fill="'+(i===1?'url(#scGrad)':'#eef2f7')+'" stroke="#b8a6c8" stroke-width="1.6" stroke-dasharray="5 3" stroke-linejoin="round"/>'}).join('');
 return '<div class="sc-wrap">'+top('返回仪表盘',"go('dash')",'<b>América del Sur</b>'+zh('南美洲'))
 +'<h2 class="sc-h">🗺️ Mapa cultural'+zh('情景区 · 文化地图')+'</h2>'+window.__scenePointsHtml()+'<p class="sc-sub"><i>mi diario de viaje</i> · Toca Argentina para explorar'+zh('点阿根廷开始探索')+'</p>'
 +'<div class="sc-grid"><div class="sc-mapbubble"><div class="sc-mapbox sa" style="aspect-ratio:420/640"><svg viewBox="70 0 420 640"><defs><linearGradient id="scGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6f7"/><stop offset=".5" stop-color="#e3d9f5"/><stop offset="1" stop-color="#f7d9e8"/></linearGradient></defs>'+paths+'</svg>'
 +'<button class="sc-pt sel" style="left:38.6%;top:69%" onclick="window.__sceneView(\'country\')"><span class="sc-dot">⭐</span><span class="sc-lab">Argentina'+zh('阿根廷')+'</span></button>'
 +'<button class="sc-pt" style="left:61.6%;top:34.3%" disabled><span class="sc-dot">🔒</span><span class="sc-lab">Brasil</span></button>'
 +'<button class="sc-pt" style="left:17.5%;top:33%" disabled><span class="sc-dot">🔒</span><span class="sc-lab">Perú</span></button></div>'
 +'<div class="sc-foot">América del Sur · Natural Earth (public domain)</div>'+stickerWall()+'</div>'
 +'<div><div class="sc-card">'+scImg('obelisco.jpg','Buenos Aires')+'<div class="sc-body"><h3>🇦🇷 Argentina'+zh('阿根廷')+'</h3><p>Del tango de Buenos Aires a las cataratas de Iguazú y el fin del mundo en Ushuaia.'+zh('从布市探戈到伊瓜苏瀑布，再到世界尽头乌斯怀亚。')+'</p><button class="sc-cta" onclick="window.__sceneView(\'country\')">Entrar'+zh('进入阿根廷')+' →</button></div></div>'
 +'<div class="sc-card sc-film"><h3>🎬 Historia interactiva'+zh('影游')+'</h3><p>Próximamente'+zh('敬请期待')+'</p></div>'+cityTour()+'<div class="sc-card" data-ad-slot="scene" style="display:none"></div></div></div></div>';
}
function cityCard(c){
 var p=prog(),i=CITIES.indexOf(c),un=unlocked(i),done=!!p.done[c.id];
 return '<div class="sc-card sc-data">'+scCarousel(c)+'<div class="sc-body">'
 +'<div class="sc-kicker">FICHA DEL LUGAR'+zh('探索点资料卡')+'</div><h3>'+c.icon+' '+esc(c.name)+zh(c.zh)+'</h3>'
 +'<p><b>'+esc(c.theme)+'</b>'+zh(c.themeZh)+'</p><p>'+esc(c.intro)+zh(c.introZh)+'</p>'
 +'<div class="sc-row"><span class="sc-chip">Nivel A2–B1</span><span class="sc-chip">⭐ +2'+zh('积分')+'</span><span class="sc-chip">'+(done?'✅ Iluminado'+zh('已点亮'):un?'Sin empezar'+zh('未开始'):'🔒 Bloqueado'+zh('待解锁'))+'</span></div>'
 +'<div class="sc-sec">PALABRAS'+zh('生词')+'</div><div class="sc-vocab">'+c.vocab.map(function(v){return '<div>'+esc(v[0])+zh(v[1])+'</div>'}).join('')+'</div>'
 +'<div class="sc-sec">FRASE'+zh('场景句')+'</div><div class="sc-phrase">«'+esc(c.phrases[0])+'»</div>'
 +(un?'<button class="sc-cta" onclick="window.__sceneTask(\''+c.id+'\')">Empezar'+zh('开始探索')+' →</button>':'<p>Completa la ciudad anterior para desbloquear.'+zh('完成上一城解锁。')+'</p>')
 +'</div></div>';
}
function countryIntro(){
 return '<div class="sc-card">'+scImg('tango.jpg','Tango')+'<div class="sc-body"><h3>📜 Historia'+zh('历史')+'</h3><p>Los pueblos originarios vivían aquí mucho antes de 1810. Argentina declaró su independencia en 1816 y recibió a millones de inmigrantes de Europa.'+zh('原住民族早在1810年前已在此生活；1816年独立，后迎来大量欧洲移民。')+'</p>'
 +'<h3>🗺️ Geografía'+zh('地理')+'</h3><p>De la selva de Iguazú a la Patagonia fría: el Aconcagua es la montaña más alta de América.'+zh('从伊瓜苏雨林到寒冷巴塔哥尼亚，阿空加瓜为美洲最高峰。')+'</p>'
 +'<h3>💃 Gente y costumbres'+zh('风土人情')+'</h3><p>El tango, el mate compartido, la cena tarde y el «vos» en lugar de «tú».'+zh('探戈、分享马黛茶、晚餐很晚、用 vos 代替 tú。')+'</p>'
 +'<h3>🍽️ Comida'+zh('美食')+'</h3><div class="sc-vocab"><div>asado'+zh('烤肉')+'</div><div>empanadas'+zh('肉馅饺')+'</div><div>mate'+zh('马黛茶')+'</div><div>dulce de leche'+zh('焦糖牛奶酱')+'</div><div>malbec'+zh('马尔贝克酒')+'</div><div>helado'+zh('冰淇淋')+'</div></div>'
 +'<div class="sc-row"><span class="sc-chip">Capital: Buenos Aires</span><span class="sc-chip">Independencia: 1816</span><span class="sc-chip">⭐ +20'+zh('整国积分')+'</span></div></div></div>';
}
function country(){
 var c=CITIES.filter(function(x){return x.id===S.city})[0]||CITIES[0];
 var LAB={cordoba:' lab-up',mendoza:' lab-bl',rosario:' lab-r',iguazu:' lab-in'};var pts=CITIES.map(function(x,i){var un=unlocked(i),done=!!prog().done[x.id];return '<button class="sc-pt'+(x.id===c.id?' sel':'')+(LAB[x.id]||(x.y>85?' lab-up':''))+'" style="left:'+x.x+'%;top:'+x.y+'%" onclick="window.__sceneCity(\''+x.id+'\')"><span class="sc-dot">'+(done?'✅':un?x.icon:'🔒')+'</span><span class="sc-lab">'+esc(x.name)+zh(x.zh)+'</span></button>'}).join('');
 var head='<div class="sc-wrap">'+top('返回南美大地图',"window.__sceneView('continent')",'<a onclick="window.__sceneView(\'continent\')">América del Sur</a> › <b>Argentina</b> › '+esc(c.name))+'<h2 class="sc-h">🇦🇷 Argentina'+zh('阿根廷')+'</h2><p class="sc-sub"><i>mi diario de viaje</i> · Toca un punto y mira su ficha'+zh('点探索点看资料卡')+'</p>';
 var neigh=SA_PATHS.map(function(d){return '<path d="'+d+'" fill="#e9eef3" stroke="#c2b2d2" stroke-width="1" stroke-linejoin="round"/>'}).join('');
 var grat='';for(var gx=150;gx<340;gx+=32)grat+='<line x1="'+gx+'" y1="305" x2="'+gx+'" y2="635" stroke="#bcd2e8" stroke-width=".7" stroke-dasharray="3 4"/>';for(var gy=340;gy<635;gy+=40)grat+='<line x1="135" y1="'+gy+'" x2="340" y2="'+gy+'" stroke="#bcd2e8" stroke-width=".7" stroke-dasharray="3 4"/>';
 return head+'<div class="sc-grid"><div class="sc-mapbubble"><div class="sc-mapbox arg" style="aspect-ratio:205/330"><svg viewBox="135 305 205 330"><defs><linearGradient id="scGrad2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6f7"/><stop offset=".5" stop-color="#e3d9f5"/><stop offset="1" stop-color="#f7d9e8"/></linearGradient><linearGradient id="scOcean" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3f0fa"/><stop offset="1" stop-color="#d3e6f5"/></linearGradient></defs><rect x="135" y="305" width="205" height="330" fill="url(#scOcean)"/>'+grat+neigh+'<path d="'+ARG_PATH+'" fill="url(#scGrad2)" stroke="#9a7fb8" stroke-width="1.7" stroke-dasharray="6 3.5" stroke-linejoin="round"/><text x="306" y="486" font-size="10" fill="#7d9dbd" font-style="italic">Océano</text><text x="306" y="499" font-size="10" fill="#7d9dbd" font-style="italic">Atlántico</text><text x="144" y="470" font-size="10" fill="#7d9dbd" font-style="italic" transform="rotate(-90 144 470)">Océano Pacífico</text><text x="316" y="330" font-size="10" fill="#a08bb8">🧭 N</text></svg>'+pts+'</div>'
 +'<div class="sc-foot">Argentina · Natural Earth (public domain)</div>'+stickerWall()+'</div>'
 +'<div>'+cityCard(c)+countryIntro()+'<div class="sc-card sc-film"><h3>🎬 Historia interactiva'+zh('影游')+'</h3><p>Próximamente'+zh('敬请期待')+'</p></div></div></div></div>';
}
function task(){
 var c=CITIES.filter(function(x){return x.id===S.city})[0]||CITIES[0];
 var head=top('返回阿根廷地图',"window.__sceneView('country')",'<a onclick="window.__sceneView(\'continent\')">América del Sur</a> › <a onclick="window.__sceneView(\'country\')">Argentina</a> › <b>'+esc(c.name)+'</b>');
 var steps=['Leer','Palabras','Frases','Quiz','Fin'];
 var bar='<div class="sc-steps">'+steps.map(function(s,i){return '<span class="'+(i===S.step?'on':'')+'">'+(i+1)+'. '+s+'</span>'}).join('')+'</div>';
 var body='';
 if(S.step===0){body=scCarousel(c)+'<div class="sc-body"><h3>'+c.icon+' '+esc(c.name)+zh(c.zh)+'</h3><p>'+esc(c.intro)+zh(c.introZh)+'</p><p>'+esc(c.theme)+zh(c.themeZh)+'</p><button class="sc-cta" onclick="window.__sceneStep(1)">Ya leí'+zh('已读')+' →</button></div>'}
 else if(S.step===1){body='<div class="sc-body"><h3>PALABRAS'+zh('生词')+'</h3><div class="sc-vocab">'+c.vocab.map(function(v,i){return '<div>'+esc(v[0])+zh(v[1])+' <button class="sc-mini" onclick="window.__sceneKnown('+i+')">'+(S.known[i]?'✅':'Lo sé')+'</button></div>'}).join('')+'</div><button class="sc-cta" onclick="window.__sceneStep(2)">Seguir'+zh('继续')+' →</button></div>'}
 else if(S.step===2){body='<div class="sc-body"><h3>FRASES'+zh('场景句跟读')+'</h3>'+c.phrases.map(function(p,i){return '<div class="sc-phrase">«'+esc(p)+'» <button class="sc-mini" onclick="window.__sceneSay('+i+')">🔊</button> <button class="sc-mini" onclick="window.__sceneSaid('+i+')">'+(S.said[i]?'✅':'Lo dije')+'</button></div>'}).join('')+'<button class="sc-cta" onclick="window.__sceneStep(3)">Seguir'+zh('继续')+' →</button></div>'}
 else if(S.step===3){
   var qs=[c.q,['¿Cómo se dice «'+c.vocab[0][1]+'» en español?',[c.vocab[0][0],c.vocab[1][0],c.vocab[2][0]],0],['«'+c.phrases[0]+'» es una frase de…',[c.name,'otro planeta','la luna'],0]];
   body='<div class="sc-body"><h3>QUIZ'+zh('答题')+'</h3>'+qs.map(function(q,qi){return '<p><b>'+(qi+1)+'. '+esc(q[0])+'</b></p><div class="sc-row">'+q[1].map(function(o,oi){var sel=S.answers[qi]===oi;return '<button class="sc-chip sc-opt'+(sel?' sel':'')+'" onclick="window.__sceneAns('+qi+','+oi+')">'+esc(o)+'</button>'}).join('')+'</div>'}).join('')
   +'<button class="sc-cta" onclick="window.__sceneFinish()">Terminar'+zh('结算')+' →</button><p id="scQuizMsg"></p></div>';
 }
 else{var p=prog();body='<div class="sc-body" style="text-align:center"><div style="font-size:52px">⭐</div><h3>¡Punto iluminado!'+zh('探索点点亮')+'</h3><p>'+esc(c.name)+' · '+litCount()+'/8</p><p>'+(window.__sceneClaimMsg||('⭐ +2'+zh('积分')+(litCount()===8?' · +4'+zh('整国奖励'):'')))+'</p><button class="sc-cta" onclick="window.__sceneView(\'country\')">Volver al mapa'+zh('返回地图')+'</button></div>'}
 return '<div class="sc-wrap">'+head+'<h2 class="sc-h">'+c.icon+' '+esc(c.name)+zh(c.zh)+'</h2>'+window.__scenePointsHtml()+bar+'<div class="sc-card sc-data">'+body+'</div>'+stickerWall()+'</div>';
}
window.__sceneUnclaimedN=function(){try{var p=prog();return p.unclaimed?Object.keys(p.unclaimed).length:0}catch(e){return 0}};
/* v105.56 显示二修：状态快照落盘＋首屏水合。settle 回来前首屏计数此前拿空快照拼 0，
   进账户页再返回才变对数——现在同 uid 有上次快照先沿用、无快照显加载态，不闪假 0；
   每次 settle 成功顺手把 claims 同步给账户明细收入组（__sceneIncomeSync），新领分不吃旧缓存。 */
window.__sceneUid=function(){try{var s=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');return s?String(s.uid||''):''}catch(e){return ''}};
window.__sceneSaveStatus=function(r){
  if(!r||!r.ok)return;
  try{localStorage.setItem('animo_scene_status_v1',JSON.stringify({uid:window.__sceneUid(),claims:r.claims||[],pendingLeft:r.pendingLeft||0,dailyCap:r.dailyCap,monthlyCap:r.monthlyCap,at:Date.now()}))}catch(e){}
  if(typeof window.__sceneIncomeSync==='function'){try{window.__sceneIncomeSync(r.claims||[])}catch(e){}}
};
(function(){try{var s=JSON.parse(localStorage.getItem('animo_scene_status_v1')||'null');if(s&&Array.isArray(s.claims)&&(!s.uid||s.uid===window.__sceneUid())&&!window.__sceneStatus){window.__sceneStatus={claims:s.claims,pendingLeft:s.pendingLeft||0,dailyCap:s.dailyCap,monthlyCap:s.monthlyCap};window.__scenePending=s.pendingLeft||0;}}catch(e){}})();
window.__scenePointsHtml=function(){var st=window.__sceneStatus||{};var dc=st.dailyCap==null?10:st.dailyCap,mc=st.monthlyCap==null?100:st.monthlyCap;var pend=Number(st.pendingLeft||window.__scenePending||0);var granted=(st.claims||[]).reduce(function(a,c){return a+Number(c.grantedCredits||0)},0);var tail=window.__guestActive?'':(Array.isArray(st.claims)?(' · 已入池 '+granted+' · 待发放 '+pend+(window.__sceneUnclaimedN()>0?' · ⚠ '+window.__sceneUnclaimedN()+' 城积分待补发，下次进入自动补发':'')):' · 已入池 读取中… · 待发放 读取中…');return '<div class="sc-card" data-scene-points style="margin:10px 0;padding:12px 16px"><b>⭐ '+(window.__guestActive?'游客不送积分,登录后探索可得':'积分入池:每城 +2,整国 +4,共 20')+'</b><div style="font-size:13px;opacity:.85">日上限 '+dc+' · 月上限 '+mc+' · 超上限进待发放,次日/次月自动入池'+tail+'</div></div>';};
window.renderScene=function(){
  if(!window.__sceneSettled&&!window.__guestActive&&typeof window._deleCloudCall==='function'){window.__sceneSettled=1;window._deleCloudCall('sceneSettle',{}).then(function(r){if(r&&r.ok){window.__sceneStatus=r;window.__scenePending=r.pendingLeft||0;window.__sceneSaveStatus(r);window.__sceneReconcile(r);if(typeof renderMain==='function')renderMain();}else{try{console.warn('[scene] sceneSettle not ok: '+((r&&r.code)||'NO_OK'))}catch(_e){}window.__sceneSettleErr=(r&&r.code)||'NO_OK';}}).catch(function(e){try{console.warn('[scene] sceneSettle failed: '+((e&&e.code)||e))}catch(_e){}window.__sceneSettleErr=(e&&e.code)||'NETWORK';});}
 var h=S.view==='continent'?continent():S.view==='task'?task():country();
 setTimeout(function(){var el=document.getElementById('scStickers');if(el&&!el._iv){var x=0;el._iv=setInterval(function(){if(!document.body.contains(el)){clearInterval(el._iv);return}if(el.matches(':hover'))return;x+=90;if(x>el.scrollWidth-el.clientWidth)x=0;el.scrollTo({left:x,behavior:'smooth'})},3000)}},50);
 return h;
};
window.__sceneView=function(v){S.view=v;renderMain();window.scrollTo(0,0)};
window.__sceneCity=function(id){S.city=id;S.view='country';renderMain()};
window.__sceneZh=function(){S.zh=!S.zh;renderMain()};
window.__sceneTask=function(id){
  /* v104.117 bug8：锁定城任务入口二次校验，旧按钮/直调绕不过 */
  var _i=CITIES.findIndex(function(c){return c.id===id;});
  if(_i<0||!unlocked(_i)){ if(typeof toast==='function')toast('完成上一城解锁','warn'); S.view='country'; if(_i>=0)S.city=id; renderMain(); return; }
  S.city=id;S.view='task';S.step=0;S.known={};S.said={};S.answers={};renderMain();window.scrollTo(0,0)};
window.__sceneStep=function(n){S.step=n;renderMain()};
window.__sceneKnown=function(i){S.known[i]=1;renderMain()};
window.__sceneSaid=function(i){S.said[i]=1;renderMain()};
window.__sceneAns=function(q,o){S.answers[q]=o;renderMain()};
window.__sceneSay=function(i){var c=CITIES.filter(function(x){return x.id===S.city})[0];try{var u=new SpeechSynthesisUtterance(c.phrases[i]);u.lang='es-ES';speechSynthesis.speak(u)}catch(e){}};
/* v105.52 领分链路修复：claim 统一入口。失败不再静默吞——有限重试 1 次、console 留痕、
   仍失败记入 p.unclaimed 待补队列并在完成页/积分面板明示；进情景区 settle 后自动补发。
   服务端 claim 幂等（终身一次），补发不会双发。 */
/* v105.54 显示对齐：领分成功后重拉 sceneSettle 刷新状态。计数（已入池/待发放）只认
   服务端 claims 汇总；此前 claims 只在本会话首次 settle 时写一次，领分回包不带 claims，
   计数定格在旧快照（真测补发+新完成共 +4 仍显 0）。refresh 内 reconcile 幂等收敛不循环。 */
window.__sceneRefreshStatus=function(){
  if(window.__guestActive||typeof window._deleCloudCall!=='function'||window.__sceneRefreshing)return;
  window.__sceneRefreshing=1;
  window._deleCloudCall('sceneSettle',{}).then(function(r){
    window.__sceneRefreshing=0;
    if(r&&r.ok){window.__sceneStatus=r;window.__scenePending=r.pendingLeft||0;window.__sceneSaveStatus(r);window.__sceneReconcile(r);if(typeof renderMain==='function')renderMain();}
  }).catch(function(){window.__sceneRefreshing=0;});
};
window.__sceneClaimCity=function(cityId,attempt){
  attempt=attempt||0;
  if(window.__guestActive||typeof window._deleCloudCall!=='function')return;
  window._deleCloudCall('sceneClaim',{country:'argentina',city:cityId}).then(function(r){
    if(r&&r.ok){
      var p=prog();if(p.unclaimed&&p.unclaimed[cityId]){delete p.unclaimed[cityId];saveP(p);}
      window.__sceneStatus=Object.assign({},window.__sceneStatus||{},r);
      window.__sceneClaimMsg='⭐ +'+(r.grantedNow||0)+zh('积分已入池')+' · '+zh('日上限')+(r.dailyCap==null?10:r.dailyCap)+' · '+zh('月上限')+(r.monthlyCap==null?100:r.monthlyCap)+(r.pendingLeft>0?' · '+r.pendingLeft+zh('积分待发放(达日/月上限,次日/次月自动入池)'):' · '+zh('待发放 0'));
      /* v105.54 ②：自动补发成功给用户可见反馈（补发了哪座城、入池多少） */
      if(window.__sceneBackfill&&window.__sceneBackfill[cityId]){
        delete window.__sceneBackfill[cityId];
        var _cn=(CITIES.filter(function(x){return x.id===cityId})[0]||{}).name||cityId;
        if(typeof toast==='function'){try{toast((r.grantedNow||0)>0?('⭐ 已自动补发：'+_cn+' +'+(r.grantedNow||0)+' 积分已入池'):('⭐ 已补发登记：'+_cn+'（进待发放，次日/次月自动入池）'),'ok')}catch(_e){}}
      }
      if(S.step===4)renderMain();
      /* v105.54 ①：计数回归服务端汇总 */
      window.__sceneRefreshStatus();
      /* v105.56 ①：领分成功即让账户明细收入组缓存失效（refresh 的 settle 同步是主路，此为兜底） */
      if(typeof window.__sceneIncomeDirty==='function'){try{window.__sceneIncomeDirty()}catch(_e){}}
    } else {
      window.__sceneClaimRetry(cityId,attempt,(r&&r.code)||'NO_OK');
    }
  }).catch(function(e){window.__sceneClaimRetry(cityId,attempt,(e&&e.code)||'NETWORK');});
};
window.__sceneClaimRetry=function(cityId,attempt,code){
  try{console.warn('[scene] sceneClaim failed city='+cityId+' code='+code+' attempt='+attempt)}catch(e){}
  if(attempt<1){setTimeout(function(){window.__sceneClaimCity(cityId,attempt+1)},1500);return;}
  var p=prog();p.unclaimed=p.unclaimed||{};p.unclaimed[cityId]=Date.now();saveP(p);
  window.__sceneClaimMsg='⭐ '+zh('积分发放失败(')+code+zh(')，已记下待补发，下次进情景区自动补发');
  if(S.step===4)renderMain();
};
/* settle 回包对齐（对账 R2(b)）：本地已完成但服务端无 claim 的城逐个补发；已有 claim 的清待补记号 */
window.__sceneReconcile=function(r){
  try{
    if(window.__guestActive||!r||!r.ok)return;
    var have={};(r.claims||[]).forEach(function(c){have[c.city]=1});
    var p=prog(),miss=[];
    CITIES.forEach(function(c){if(p.done[c.id]&&!have[c.id])miss.push(c.id);});
    var changed=false;Object.keys(p.unclaimed||{}).forEach(function(id){if(have[id]){delete p.unclaimed[id];changed=true;}});
    if(changed)saveP(p);
    miss.forEach(function(id,i){window.__sceneBackfill=window.__sceneBackfill||{};window.__sceneBackfill[id]=1;setTimeout(function(){window.__sceneClaimCity(id,0)},400*(i+1));});
    if(miss.length)try{console.warn('[scene] reconcile re-claim: '+miss.join(','))}catch(e){}
  }catch(e){}
};
window.__sceneFinish=function(){
 var _fi=CITIES.findIndex(function(c){return c.id===S.city;});
 if(_fi<0||!unlocked(_fi)){ if(typeof toast==='function')toast('完成上一城解锁','warn'); return; } /* v104.117 bug8 */
 var c=CITIES.filter(function(x){return x.id===S.city})[0];
 var correct=[0,0,0].filter(function(a,i){return S.answers[i]===a}).length;
 if(correct<2){var m=document.getElementById('scQuizMsg');if(m)m.textContent='Inténtalo otra vez: necesitas 2 de 3.';return}
 var p=prog(),today=new Date().toISOString().slice(0,10),newly=false;
 if(!p.done[c.id]){newly=true;
   p.done[c.id]=Date.now();p.day=today;p.dayCount=(p.day===today?(p.dayCount||0):0)+1;
   var guest=!!window.__guestActive;
   p.claims.push({city:c.id,credits:2,at:Date.now(),guest:guest,settled:false});
   if(litCount()===7||CITIES.every(function(x){return p.done[x.id]})){if(!p.countryBonus){p.countryBonus=1;p.claims.push({city:'argentina',credits:4,at:Date.now(),guest:guest,settled:false})}}
   saveP(p);
   /* v104.76 情景区积分入池:服务端执法日10月100,超上限待发放不吞;游客不送 */
   if(!guest&&typeof window._deleCloudCall==='function'){
     window.__sceneClaimMsg='⭐ Enviando…'+zh('积分发放中…');
     window.__sceneClaimCity(c.id,0);
   } else if(guest){window.__sceneClaimMsg='⭐ '+zh('游客不送积分,登录后探索可得');}
 }
 S.step=4;renderMain();
 if(newly)setTimeout(function(){window.__sceneStampSurprise(c.id)},350);
};
window.__sceneEntryHtml=function(){
 return '<div class="card" style="grid-column:1/-1;cursor:pointer;background:linear-gradient(135deg,#fdf3f8,#f1eafd);border:1.5px dashed #d8c0d8;border-radius:20px;padding:16px 18px" onclick="go(\'scene\')"><h3 style="margin:0 0 4px">🗺️ 情景区 · 文化地图</h3><p style="margin:0;color:#7d6890;font-size:13.5px">América del Sur › Argentina · 探索 8 城，每城 +2、整国 +4 共 +20 积分入池 · 日上限 10 · 月上限 100 · 超上限待发放自动入池 · 已点亮 '+litCount()+'/8</p></div>';
};
})();

